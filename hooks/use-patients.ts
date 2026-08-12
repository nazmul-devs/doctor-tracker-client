import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { patientApi, type PatientListParams, type UpdatePatientInput } from '@/lib/api/patients';
import { ApiClientError } from '@/lib/api/client';
import { queryKeys } from '@/lib/query-keys';

function errMsg(err: unknown, fallback: string) {
  return err instanceof ApiClientError ? err.message : fallback;
}

export function usePatients(params: PatientListParams) {
  return useQuery({
    queryKey: queryKeys.patients.list(params),
    queryFn: async () => patientApi.list(params),
    placeholderData: (prev) => prev,
  });
}

export function useUpdatePatient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdatePatientInput }) => patientApi.update(id, payload),
    onSuccess: () => {
      toast.success('Patient updated successfully');
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not update patient')),
  });
}

export function useDeletePatient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => patientApi.remove(id),
    onSuccess: () => {
      toast.success('Patient deleted');
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not delete patient')),
  });
}
