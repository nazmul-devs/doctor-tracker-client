'use client';

import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function PatientFilters({
  search,
  onSearchChange,
  condition,
  onConditionChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  condition: string;
  onConditionChange: (value: string) => void;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClear: () => void;
}) {
  const hasFilters = !!search || condition !== 'all' || !!dateFrom || !!dateTo;

  return (
    <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1 lg:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search patient name…" className="pl-9" />
      </div>

      <Select value={condition} onValueChange={onConditionChange}>
        <SelectTrigger className="lg:w-[170px]">
          <SelectValue placeholder="All conditions" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All conditions</SelectItem>
          <SelectItem value="critical">Critical</SelectItem>
          <SelectItem value="stable">Stable</SelectItem>
          <SelectItem value="recovering">Recovering</SelectItem>
          <SelectItem value="discharged">Discharged</SelectItem>
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <label className="text-xs text-muted-foreground">Admitted from</label>
        <Input type="date" value={dateFrom} onChange={(e) => onDateFromChange(e.target.value)} className="w-[150px]" />
        <label className="text-xs text-muted-foreground">to</label>
        <Input type="date" value={dateTo} onChange={(e) => onDateToChange(e.target.value)} className="w-[150px]" />
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClear} className="gap-1.5 text-muted-foreground">
          <X className="h-3.5 w-3.5" /> Clear
        </Button>
      )}
    </div>
  );
}
