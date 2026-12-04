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
    dashed?: boolean;
  }
> = {
  'Deployed in a classroom': {
    Icon: GraduationCap,
    toneClass: 'border-[#8B7CFF]/45 bg-[#8B7CFF]/12 text-[#E8EAF6]',
  },
  'Completed prototype': {
    Icon: Wrench,
    toneClass: 'border-[#8B7CFF]/35 bg-[#1E2340] text-[#E8EAF6]',
  },
  Implemented: {
    Icon: CheckCircle2,
    toneClass: 'border-[#2A3052] bg-[#1E2340] text-[#E8EAF6]',
  },
  'Submitted, awaiting decision': {
    Icon: Clock,
    toneClass: 'border-dashed border-[#8B7CFF]/55 bg-[#171B33] text-[#E8EAF6]',
    dashed: true,
  },
  'In progress': {
    Icon: Compass,
    toneClass: 'border-dashed border-[#FFB86B]/55 bg-[#FFB86B]/10 text-[#E8EAF6]',
    dashed: true,
  },
  'Hackathon project': {
    Icon: Award,
    toneClass: 'border-[#8B7CFF]/40 bg-[#1E2340] text-[#E8EAF6]',
  },
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  const Icon = cfg.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[8px] border px-2.5 py-1 text-xs font-medium leading-none ${cfg.toneClass} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0 text-[#8B7CFF]" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
