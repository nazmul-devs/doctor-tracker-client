import { PortalShell } from '@/components/layout/portal-shell';

export default function DoctorsLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell>{children}</PortalShell>;
}
