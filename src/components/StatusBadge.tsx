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
    toneClass: 'border-[#64D98B]/60 bg-[#64D98B]/12 text-[#64D98B]',
    iconColor: 'text-[#64D98B]',
  },
  'Completed prototype': {
    Icon: Wrench,
    toneClass: 'border-[#369C68]/60 bg-[#202832] text-[#E7E9E8]',
    iconColor: 'text-[#64D98B]',
  },
  Implemented: {
    Icon: CheckCircle2,
    toneClass: 'border-[#2A333E] bg-[#202832] text-[#E7E9E8]',
    iconColor: 'text-[#64D98B]',
  },
  'Submitted, awaiting decision': {
    Icon: Clock,
    toneClass: 'border-dashed border-[#F1E8CF]/55 bg-[#171C24] text-[#F1E8CF]',
    iconColor: 'text-[#F1E8CF]',
  },
  'In progress': {
    Icon: Compass,
    toneClass: 'border-dashed border-[#F1E8CF]/65 bg-[#F1E8CF]/10 text-[#F1E8CF]',
    iconColor: 'text-[#F1E8CF]',
  },
  'Hackathon project': {
    Icon: Award,
    toneClass: 'border-[#F1E8CF]/50 bg-[#202832] text-[#F1E8CF]',
    iconColor: 'text-[#F1E8CF]',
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
