'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useReactTable, getCoreRowModel, createColumnHelper } from '@tanstack/react-table';
import { MoreHorizontal, Plus, Stethoscope } from 'lucide-react';

import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { PaginationBar } from '@/components/shared/pagination-bar';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DoctorFilters } from '@/components/doctors/doctor-filters';
import { DoctorFormDialog } from '@/components/doctors/doctor-form-dialog';
import { useDoctors, useDeleteDoctor } from '@/hooks/use-doctors';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Doctor } from '@/types';

const columnHelper = createColumnHelper<Doctor>();

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function DoctorsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  const [formOpen, setFormOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [deletingDoctor, setDeletingDoctor] = useState<Doctor | null>(null);

  const params = useMemo(
    () => ({ page, limit: 10, search: debouncedSearch, dateFrom, dateTo }),
    [page, debouncedSearch, dateFrom, dateTo]
  );

  const { data, isLoading, isFetching } = useDoctors(params);
  const deleteMutation = useDeleteDoctor();

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: 'Doctor',
        cell: (info) => {
          const doctor = info.row.original;
          return (
            <Link href={`/doctors/${doctor._id}`} className="flex items-center gap-3 hover:underline">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{initials(doctor.name)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{doctor.name}</span>
            </Link>
          );
        },
      }),
      columnHelper.accessor('specialization', { header: 'Specialization' }),
      columnHelper.accessor('hospital', { header: 'Hospital' }),
      columnHelper.accessor('phone', { header: 'Phone' }),
      columnHelper.accessor('email', { header: 'Email' }),
      columnHelper.display({
        id: 'actions',
        header: '',
        cell: (info) => {
          const doctor = info.row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/doctors/${doctor._id}`}>View patients</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setEditingDoctor(doctor);
                    setFormOpen(true);
                  }}
                >
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => setDeletingDoctor(doctor)}
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      }),
    ],
    []
  );

  const table = useReactTable({
    data: data?.data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <PageHeader
        title="Doctors"
        description="Manage your network's doctor directory."
        action={
          <Button
            onClick={() => {
              setEditingDoctor(null);
              setFormOpen(true);
            }}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" /> Add doctor
          </Button>
        }
      />

      <DoctorFilters
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={(v) => {
          setDateFrom(v);
          setPage(1);
        }}
        onDateToChange={(v) => {
          setDateTo(v);
          setPage(1);
        }}
        onClear={() => {
          setSearch('');
          setDateFrom('');
          setDateTo('');
          setPage(1);
        }}
      />

      <DataTable
        table={table}
        isLoading={isLoading || isFetching}
        columnCount={columns.length}
        emptyMessage={
          search || dateFrom || dateTo
            ? 'No doctors match these filters.'
            : 'No doctors yet — add your first doctor to get started.'
        }
      />

      <PaginationBar meta={data?.meta} onPageChange={setPage} />

      <DoctorFormDialog open={formOpen} onOpenChange={setFormOpen} doctor={editingDoctor} />

      <ConfirmDialog
        open={!!deletingDoctor}
        onOpenChange={(open) => !open && setDeletingDoctor(null)}
        title={`Delete ${deletingDoctor?.name}?`}
        description="This permanently deletes the doctor and every patient assigned to them. This can't be undone."
        isPending={deleteMutation.isPending}
        onConfirm={() => {
          if (!deletingDoctor) return;
          deleteMutation.mutate(deletingDoctor._id, { onSuccess: () => setDeletingDoctor(null) });
        }}
      />

      {data?.data.length === 0 && !isLoading && !search && !dateFrom && !dateTo && (
        <div className="mt-6 flex flex-col items-center gap-2 rounded-lg border border-dashed border-border py-10 text-center">
          <Stethoscope className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Your doctor directory is empty.</p>
        </div>
      )}
    </div>
  );
}
