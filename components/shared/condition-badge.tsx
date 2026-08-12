import { Badge } from '@/components/ui/badge';
import type { PatientCondition } from '@/types';

const LABELS: Record<PatientCondition, string> = {
  critical: 'Critical',
  stable: 'Stable',
  recovering: 'Recovering',
  discharged: 'Discharged',
};

export function ConditionBadge({ condition }: { condition: PatientCondition }) {
  return <Badge variant={condition}>{LABELS[condition]}</Badge>;
}
