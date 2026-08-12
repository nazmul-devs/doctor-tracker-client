import { apiRequest } from './client';
import type { Doctor, Patient } from '@/types';

export interface DoctorListParams {
  page?: number;
  limit?: number;
  search?: string;
  specialization?: string;
  hospital?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DoctorInput {
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
}

export interface DoctorPatientListParams {
  page?: number;
  limit?: number;
  search?: string;
  condition?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface AddPatientInput {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  condition?: string;
  phone?: string;
  email?: string;
  admissionDate?: string;
  notes?: string;
}

export const doctorApi = {
  list: (params: DoctorListParams) => apiRequest<Doctor[]>('/doctors', { params: params as any }),
  get: (id: string) => apiRequest<Doctor>(`/doctors/${id}`),
  create: (payload: DoctorInput) => apiRequest<Doctor>('/doctors', { method: 'POST', body: payload }),
  update: (id: string, payload: Partial<DoctorInput>) =>
    apiRequest<Doctor>(`/doctors/${id}`, { method: 'PUT', body: payload }),
  remove: (id: string) => apiRequest<null>(`/doctors/${id}`, { method: 'DELETE' }),

  patients: (id: string, params: DoctorPatientListParams) =>
    apiRequest<Patient[]>(`/doctors/${id}/patients`, { params: params as any }),
  addPatient: (id: string, payload: AddPatientInput) =>
    apiRequest<Patient>(`/doctors/${id}/patients`, { method: 'POST', body: payload }),
  removePatient: (id: string, patientId: string) =>
    apiRequest<null>(`/doctors/${id}/patients/${patientId}`, { method: 'DELETE' }),
};
