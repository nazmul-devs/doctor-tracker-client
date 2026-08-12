import { apiRequest } from './client';
import type { Patient } from '@/types';

export interface PatientListParams {
  page?: number;
  limit?: number;
  search?: string;
  condition?: string;
  doctor?: string;
  gender?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface UpdatePatientInput {
  name?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  condition?: string;
  phone?: string;
  email?: string;
  doctor?: string;
  admissionDate?: string;
  notes?: string;
}

export const patientApi = {
  list: (params: PatientListParams) => apiRequest<Patient[]>('/patients', { params: params as any }),
  get: (id: string) => apiRequest<Patient>(`/patients/${id}`),
  update: (id: string, payload: UpdatePatientInput) =>
    apiRequest<Patient>(`/patients/${id}`, { method: 'PUT', body: payload }),
  remove: (id: string) => apiRequest<null>(`/patients/${id}`, { method: 'DELETE' }),
};
