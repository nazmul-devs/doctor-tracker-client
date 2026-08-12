import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { doctorApi, type DoctorListParams, type DoctorInput, type DoctorPatientListParams, type AddPatientInput } from '@/lib/api/doctors';
import { ApiClientError } from '@/lib/api/client';
import { queryKeys } from '@/lib/query-keys';

function errMsg(err: unknown, fallback: string) {
  return err instanceof ApiClientError ? err.message : fallback;
}

export function useDoctors(params: DoctorListParams) {
  return useQuery({
    queryKey: queryKeys.doctors.list(params),
    queryFn: async () => doctorApi.list(params),
    placeholderData: (prev) => prev,
  });
}

export function useDoctor(id: string) {
  return useQuery({
    queryKey: queryKeys.doctors.detail(id),
    queryFn: async () => (await doctorApi.get(id)).data,
    enabled: !!id,
  });
}

export function useCreateDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: DoctorInput) => doctorApi.create(payload),
    onSuccess: () => {
      toast.success('Doctor created successfully');
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not create doctor')),
  });
}

export function useUpdateDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<DoctorInput> }) => doctorApi.update(id, payload),
    onSuccess: (_data, variables) => {
      toast.success('Doctor updated successfully');
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.detail(variables.id) });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not update doctor')),
  });
}

export function useDeleteDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => doctorApi.remove(id),
    onSuccess: () => {
      toast.success('Doctor deleted');
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not delete doctor')),
  });
}

export function useDoctorPatients(id: string, params: DoctorPatientListParams) {
  return useQuery({
    queryKey: queryKeys.doctors.patients(id, params),
    queryFn: async () => doctorApi.patients(id, params),
    enabled: !!id,
    placeholderData: (prev) => prev,
  });
}

export function useAddPatientToDoctor(doctorId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AddPatientInput) => doctorApi.addPatient(doctorId, payload),
    onSuccess: () => {
      toast.success('Patient added');
      queryClient.invalidateQueries({ queryKey: ['doctors', doctorId, 'patients'] });
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not add patient')),
  });
}

export function useRemovePatientFromDoctor(doctorId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (patientId: string) => doctorApi.removePatient(doctorId, patientId),
    onSuccess: () => {
      toast.success('Patient removed');
      queryClient.invalidateQueries({ queryKey: ['doctors', doctorId, 'patients'] });
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
    },
    onError: (err) => toast.error(errMsg(err, 'Could not remove patient')),
  });
}
