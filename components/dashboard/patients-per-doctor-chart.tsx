'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { PatientsPerDoctor } from '@/types';

export function PatientsPerDoctorChart({ data }: { data: PatientsPerDoctor[] }) {
  const chartData = data.slice(0, 8).map((d) => ({
    name: d.doctorName.length > 14 ? `${d.doctorName.slice(0, 14)}…` : d.doctorName,
    patients: d.patientCount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patients per doctor</CardTitle>
        <CardDescription>Top doctors by current patient load</CardDescription>
      </CardHeader>
      <CardContent className="pl-0">
        {chartData.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">No patient data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                tickLine={false}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={50}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--secondary))' }}
                contentStyle={{
                  background: 'hsl(var(--surface))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="patients" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
