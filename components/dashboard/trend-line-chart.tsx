'use client';

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { MonthlyTrendPoint } from '@/types';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function mergeTrends(doctors: MonthlyTrendPoint[], patients: MonthlyTrendPoint[]) {
  const map = new Map<string, { key: string; label: string; doctors: number; patients: number }>();

  const ensure = (p: MonthlyTrendPoint) => {
    const key = `${p.year}-${p.month}`;
    if (!map.has(key)) {
      map.set(key, { key, label: `${MONTH_LABELS[p.month - 1]} ${String(p.year).slice(2)}`, doctors: 0, patients: 0 });
    }
    return map.get(key)!;
  };

  doctors.forEach((p) => (ensure(p).doctors = p.count));
  patients.forEach((p) => (ensure(p).patients = p.count));

  return Array.from(map.values()).sort((a, b) => (a.key > b.key ? 1 : -1));
}

export function TrendLineChart({
  doctorsByMonth,
  patientsByMonth,
}: {
  doctorsByMonth: MonthlyTrendPoint[];
  patientsByMonth: MonthlyTrendPoint[];
}) {
  const data = mergeTrends(doctorsByMonth, patientsByMonth);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registration trend</CardTitle>
        <CardDescription>New doctors and patients over the last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="pl-0">
        {data.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">Not enough data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                tickLine={false}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--surface))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="doctors" name="Doctors" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="patients" name="Patients" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
