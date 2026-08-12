import { z } from 'zod';

export const doctorSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  specialization: z.string().min(1, 'Specialization is required').max(100),
  hospital: z.string().min(1, 'Hospital is required').max(150),
  phone: z
    .string()
    .min(1, 'Phone is required')
    .regex(/^[0-9+\-\s()]{6,20}$/, 'Enter a valid phone number'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
});

export type DoctorFormValues = z.infer<typeof doctorSchema>;
