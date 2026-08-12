import { apiRequest } from './client';
import type { DashboardStats } from '@/types';

export const dashboardApi = {
  stats: () => apiRequest<DashboardStats>('/dashboard/stats'),
};
