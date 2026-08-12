'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useReactTable, getCoreRowModel, createColumnHelper } from '@tanstack/react-table';
import { MoreHorizontal, Users } from 'lucide-react';
import { format } from 'date-fns';

import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { PaginationBar } from '@/components/shared/pagination-bar';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { ConditionBadge } from '@/components/shared/condition-badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PatientFilters } from '@/components/patients/patient-filters';
import { PatientEditDialog } from '@/components/patients/patient-edit-dialog';
import { usePatients, useDeletePatient } from '@/hooks/use-patients';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Patient, DoctorRef } from '@/types';

const columnHelper = createColumnHelper<Patient>();

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function doctorLabel(doctor: Patient['doctor']) {
  if (typeof doctor === 'string') return doctor;
  const ref = doctor as DoctorRef;
  return ref?.name || '—';
}

export default function PatientsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [condition, setCondition] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [deletingPatient, setDeletingPatient] = useState<Patient | null>(null);

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      search: debouncedSearch,
      condition: condition === 'all' ? undefined : condition,
      dateFrom,
      dateTo,
    }),
    [page, debouncedSearch, condition, dateFrom, dateTo]
  );

  const { data, isLoading, isFetching } = usePatients(params);
  const deleteMutation = useDeletePatient();

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: 'Patient',
        cell: (info) => {
          const p = info.row.original;
          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{initials(p.name)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.age} yrs · {p.gender}
                </p>
              </div>
            </div>
          );
        },
      }),
      columnHelper.display({
        id: 'doctor',
        header: 'Doctor',
        cell: (info) => {
          const doctor = info.row.original.doctor;
          const id = typeof doctor === 'string' ? doctor : doctor._id;
          return (
            <Link href={`/doctors/${id}`} className="text-sm hover:underline">
              {doctorLabel(doctor)}
            </Link>
          );
        },
      }),
      columnHelper.accessor('condition', {
        header: 'Condition',
        cell: (info) => <ConditionBadge condition={info.getValue()} />,
      }),
      columnHelper.accessor('admissionDate', {
        header: 'Admitted',
        cell: (info) => format(new Date(info.getValue()), 'MMM d, yyyy'),
      }),
      columnHelper.display({
        id: 'actions',
        header: '',
        cell: (info) => {
          const patient = info.row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setEditingPatient(patient)}>Edit</DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => setDeletingPatient(patient)}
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

  const hasActiveFilters = !!search || condition !== 'all' || !!dateFrom || !!dateTo;

  return (
    <div>
      <PageHeader title="Patients" description="Every patient across your hospital network, in one place." />

      <PatientFilters
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        condition={condition}
        onConditionChange={(v) => {
          setCondition(v);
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
          setCondition('all');
          setDateFrom('');
          setDateTo('');
          setPage(1);
        }}
      />

      <DataTable
        table={table}
        isLoading={isLoading || isFetching}
        columnCount={columns.length}
        emptyMessage={hasActiveFilters ? 'No patients match these filters.' : 'No patients yet.'}
      />

      <PaginationBar meta={data?.meta} onPageChange={setPage} />

      <PatientEditDialog patient={editingPatient} open={!!editingPatient} onOpenChange={(open) => !open && setEditingPatient(null)} />

      <ConfirmDialog
        open={!!deletingPatient}
        onOpenChange={(open) => !open && setDeletingPatient(null)}
        title={`Delete ${deletingPatient?.name}?`}
        description="This permanently deletes the patient's record. This can't be undone."
        isPending={deleteMutation.isPending}
        onConfirm={() => {
          if (!deletingPatient) return;
          deleteMutation.mutate(deletingPatient._id, { onSuccess: () => setDeletingPatient(null) });
        }}
      />

      {data?.data.length === 0 && !isLoading && !hasActiveFilters && (
        <div className="mt-6 flex flex-col items-center gap-2 rounded-lg border border-dashed border-border py-10 text-center">
          <Users className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No patients yet — add patients from a doctor's profile.</p>
        </div>
      )}
    </div>
  );
}
