'use client';

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ConditionBreakdown, PatientCondition } from '@/types';

const COLORS: Record<PatientCondition, string> = {
  critical: 'hsl(var(--status-critical))',
  stable: 'hsl(var(--status-stable))',
  recovering: 'hsl(var(--status-recovering))',
  discharged: 'hsl(var(--status-discharged))',
};

const LABELS: Record<PatientCondition, string> = {
  critical: 'Critical',
  stable: 'Stable',
  recovering: 'Recovering',
  discharged: 'Discharged',
};

export function ConditionPieChart({ data }: { data: ConditionBreakdown[] }) {
  const chartData = data.map((d) => ({ name: LABELS[d.condition], key: d.condition, value: d.count }));
  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patients by condition</CardTitle>
        <CardDescription>Current distribution across {total} patients</CardDescription>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No patient data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                {chartData.map((entry) => (
                  <Cell key={entry.key} fill={COLORS[entry.key as PatientCondition]} stroke="hsl(var(--surface))" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--surface))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, color: 'hsl(var(--muted-foreground))' }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
