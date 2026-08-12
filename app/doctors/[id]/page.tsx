'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useReactTable, getCoreRowModel, createColumnHelper } from '@tanstack/react-table';
import { ArrowLeft, Mail, Phone, Plus, Trash2, Building2, Stethoscope } from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/shared/data-table';
import { PaginationBar } from '@/components/shared/pagination-bar';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { ConditionBadge } from '@/components/shared/condition-badge';
import { AddPatientDialog } from '@/components/doctors/add-patient-dialog';
import { useDoctor, useDoctorPatients, useRemovePatientFromDoctor } from '@/hooks/use-doctors';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Patient } from '@/types';

const columnHelper = createColumnHelper<Patient>();

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function DoctorDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const doctorId = params.id;

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [condition, setCondition] = useState('all');
  const debouncedSearch = useDebouncedValue(search);

  const [addOpen, setAddOpen] = useState(false);
  const [removing, setRemoving] = useState<Patient | null>(null);

  const { data: doctor, isLoading: doctorLoading } = useDoctor(doctorId);
  const patientParams = useMemo(
    () => ({ page, limit: 8, search: debouncedSearch, condition: condition === 'all' ? undefined : condition }),
    [page, debouncedSearch, condition]
  );
  const { data: patientsData, isLoading: patientsLoading, isFetching } = useDoctorPatients(doctorId, patientParams);
  const removeMutation = useRemovePatientFromDoctor(doctorId);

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
      columnHelper.accessor('condition', {
        header: 'Condition',
        cell: (info) => <ConditionBadge condition={info.getValue()} />,
      }),
      columnHelper.accessor('admissionDate', {
        header: 'Admitted',
        cell: (info) => format(new Date(info.getValue()), 'MMM d, yyyy'),
      }),
      columnHelper.display({
        id: 'contact',
        header: 'Contact',
        cell: (info) => {
          const p = info.row.original;
          return (
            <div className="text-xs text-muted-foreground">
              {p.phone && <div>{p.phone}</div>}
              {p.email && <div>{p.email}</div>}
              {!p.phone && !p.email && '—'}
            </div>
          );
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: '',
        cell: (info) => (
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setRemoving(info.row.original)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        ),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: patientsData?.data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <Button variant="ghost" size="sm" className="mb-4 gap-1.5 text-muted-foreground" onClick={() => router.push('/doctors')}>
        <ArrowLeft className="h-4 w-4" /> Back to doctors
      </Button>

      {doctorLoading ? (
        <Skeleton className="h-32 w-full" />
      ) : doctor ? (
        <Card className="mb-6">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="text-lg">{initials(doctor.name)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-display text-xl font-semibold tracking-tight">{doctor.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Stethoscope className="h-3.5 w-3.5" /> {doctor.specialization}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5" /> {doctor.hospital}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" /> {doctor.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" /> {doctor.email}
                  </span>
                </div>
              </div>
            </div>
            <Button onClick={() => setAddOpen(true)} className="gap-1.5 self-start sm:self-auto">
              <Plus className="h-4 w-4" /> Add patient
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search this doctor's patients…"
          className="sm:max-w-xs"
        />
        <Select
          value={condition}
          onValueChange={(v) => {
            setCondition(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="sm:w-[180px]">
            <SelectValue placeholder="All conditions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All conditions</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="stable">Stable</SelectItem>
            <SelectItem value="recovering">Recovering</SelectItem>
            <SelectItem value="discharged">Discharged</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        table={table}
        isLoading={patientsLoading || isFetching}
        columnCount={columns.length}
        emptyMessage="No patients assigned to this doctor yet."
      />

      <PaginationBar meta={patientsData?.meta} onPageChange={setPage} />

      <AddPatientDialog doctorId={doctorId} open={addOpen} onOpenChange={setAddOpen} />

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
        title={`Remove ${removing?.name}?`}
        description="This removes the patient from this doctor's list and deletes their record."
        confirmLabel="Remove"
        isPending={removeMutation.isPending}
        onConfirm={() => {
          if (!removing) return;
          removeMutation.mutate(removing._id, { onSuccess: () => setRemoving(null) });
        }}
      />
    </div>
  );
}
