export interface ApiMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: ApiMeta;
}

export interface ApiErrorShape {
  success: false;
  message: string;
  details?: { field: string; message: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export type PatientCondition = 'critical' | 'stable' | 'recovering' | 'discharged';
export type PatientGender = 'male' | 'female' | 'other';

export interface DoctorRef {
  _id: string;
  name: string;
  specialization: string;
  hospital: string;
}

export interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: PatientGender;
  phone?: string;
  email?: string;
  condition: PatientCondition;
  doctor: string | DoctorRef;
  admissionDate: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatientsPerDoctor {
  doctorId: string;
  doctorName: string;
  specialization: string;
  patientCount: number;
}

export interface ConditionBreakdown {
  condition: PatientCondition;
  count: number;
}

export interface MonthlyTrendPoint {
  year: number;
  month: number;
  count: number;
}

export interface SpecializationCount {
  specialization: string;
  count: number;
}

export interface DashboardStats {
  totals: {
    totalDoctors: number;
    totalPatients: number;
    avgPatientsPerDoctor: number;
  };
  patientsPerDoctor: PatientsPerDoctor[];
  patientsByCondition: ConditionBreakdown[];
  trends: {
    doctorsByMonth: MonthlyTrendPoint[];
    patientsByMonth: MonthlyTrendPoint[];
  };
  topSpecializations: SpecializationCount[];
}
