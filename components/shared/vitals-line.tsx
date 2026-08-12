import { cn } from '@/lib/utils';

export function VitalsLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('vitals-line', className)}
      aria-hidden="true"
    >
      <path
        d="M0 30 H120 L140 30 L155 8 L170 52 L185 30 L200 30 H230 L245 18 L258 42 L270 30 H400"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
