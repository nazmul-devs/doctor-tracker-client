'use client';

import { LayoutDashboard, Stethoscope, Users, ShieldCheck } from 'lucide-react';
import { NavLink } from './nav-link';
import { VitalsLine } from '@/components/shared/vitals-line';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/doctors', label: 'Doctors', icon: Stethoscope },
  { href: '/patients', label: 'Patients', icon: Users },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-primary text-primary-foreground">
      <div className="flex items-center gap-2.5 px-5 py-6">
        <ShieldCheck className="h-6 w-6" />
        <span className="font-display text-lg font-semibold tracking-tight">Vitals</span>
      </div>

      <div className="px-5 pb-6">
        <VitalsLine className="h-8 w-full text-primary-foreground/40" />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} {...item} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="px-5 py-6 text-xs text-primary-foreground/40">Doctor-Patient Portal · v1.0</div>
    </div>
  );
}
