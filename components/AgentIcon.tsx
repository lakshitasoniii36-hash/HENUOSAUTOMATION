'use client';

import { 
  BookOpen, 
  Newspaper, 
  Plane, 
  GraduationCap, 
  Gamepad2, 
  BarChart3 
} from 'lucide-react';
import type { IconName } from '@/lib/agents';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<IconName, LucideIcon> = {
  BookOpen,
  Newspaper,
  Plane,
  GraduationCap,
  Chess: Gamepad2, // Using Gamepad2 as Chess icon is not available in lucide-react
  BarChart3,
};

interface AgentIconProps {
  icon: IconName;
  className?: string;
}

export default function AgentIcon({ icon, className }: AgentIconProps) {
  const Icon = iconMap[icon];
  return <Icon className={className} />;
}

