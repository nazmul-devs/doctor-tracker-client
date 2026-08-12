import { z } from 'zod';

export const conditionEnum = z.enum(['critical', 'stable', 'recovering', 'discharged']);
export const genderEnum = z.enum(['male', 'female', 'other']);

export const addPatientSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  age: z.coerce.number().int().min(0, 'Age must be 0 or greater').max(150, 'Enter a realistic age'),
  gender: genderEnum,
  condition: conditionEnum.default('stable'),
  phone: z.string().optional().or(z.literal('')),
  email: z.string().email('Enter a valid email').optional().or(z.literal('')),
  admissionDate: z.string().min(1, 'Admission date is required'),
  notes: z.string().max(2000).optional().or(z.literal('')),
});

export type AddPatientFormValues = z.infer<typeof addPatientSchema>;

export const editPatientSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  age: z.coerce.number().int().min(0).max(150),
  gender: genderEnum,
  condition: conditionEnum,
  doctor: z.string().min(1, 'Doctor is required'),
  phone: z.string().optional().or(z.literal('')),
  email: z.string().email('Enter a valid email').optional().or(z.literal('')),
  admissionDate: z.string().min(1, 'Admission date is required'),
  notes: z.string().max(2000).optional().or(z.literal('')),
});

export type EditPatientFormValues = z.infer<typeof editPatientSchema>;
