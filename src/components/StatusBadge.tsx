import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Wrench,
} from 'lucide-react';
import type { ItemStatus } from '../data/types';

interface StatusBadgeProps {
  status: ItemStatus;
  className?: string;
}

const statusConfig: Record<
  ItemStatus,
  {
    Icon: typeof CheckCircle2;
    toneClass: string;
    iconColor: string;
  }
> = {
  'Deployed in a classroom': {
    Icon: GraduationCap,
    toneClass: 'border-accent/65 bg-canvas text-accent',
    iconColor: 'text-accent',
  },
  'Completed prototype': {
    Icon: Wrench,
    toneClass: 'border-accent-dim/65 bg-elevated text-ink',
    iconColor: 'text-accent',
  },
  Implemented: {
    Icon: CheckCircle2,
    toneClass: 'border-line bg-elevated text-ink',
    iconColor: 'text-accent',
  },
  'Submitted, awaiting decision': {
    Icon: Clock,
    toneClass: 'border-dashed border-heading/55 bg-surface text-heading',
    iconColor: 'text-heading',
  },
  'In progress': {
    Icon: Compass,
    toneClass: 'border-dashed border-heading/65 bg-canvas text-heading',
    iconColor: 'text-heading',
  },
  'Hackathon project': {
    Icon: Award,
    toneClass: 'border-heading/50 bg-elevated text-heading',
    iconColor: 'text-heading',
  },
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  const Icon = cfg.Icon;

  return (
    <span
      className={`font-mono-code inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-[11px] font-medium leading-none ${cfg.toneClass} ${className}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${cfg.iconColor}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
