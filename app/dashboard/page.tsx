'use client';

import { Stethoscope, Users, Activity } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { PatientsPerDoctorChart } from '@/components/dashboard/patients-per-doctor-chart';
import { ConditionPieChart } from '@/components/dashboard/condition-pie-chart';
import { TrendLineChart } from '@/components/dashboard/trend-line-chart';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardStats } from '@/hooks/use-dashboard';

export default function DashboardPage() {
  const { data, isLoading, isError } = useDashboardStats();

  return (
    <div>
      <PageHeader title="Dashboard" description="A live snapshot of your hospital network's doctors and patients." />

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      )}

      {isError && (
        <Card>
          <CardContent className="p-8 text-center text-sm text-muted-foreground">
            Couldn't load dashboard statistics. Check that the API server is running and reachable.
          </CardContent>
        </Card>
      )}

      {data && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total Doctors" value={data.totals.totalDoctors} icon={Stethoscope} />
            <StatCard label="Total Patients" value={data.totals.totalPatients} icon={Users} accent="accent" />
            <StatCard label="Avg. Patients / Doctor" value={data.totals.avgPatientsPerDoctor} icon={Activity} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <PatientsPerDoctorChart data={data.patientsPerDoctor} />
            <ConditionPieChart data={data.patientsByCondition} />
          </div>

          <TrendLineChart doctorsByMonth={data.trends.doctorsByMonth} patientsByMonth={data.trends.patientsByMonth} />

          <Card>
            <CardHeader>
              <CardTitle>Top specializations</CardTitle>
              <CardDescription>Most common specializations among registered doctors</CardDescription>
            </CardHeader>
            <CardContent>
              {data.topSpecializations.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No doctors registered yet.</p>
              ) : (
                <ul className="divide-y divide-border">
                  {data.topSpecializations.map((s) => (
                    <li key={s.specialization} className="flex items-center justify-between py-2.5 text-sm">
                      <span>{s.specialization}</span>
                      <span className="font-mono tabular-nums text-muted-foreground">{s.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
