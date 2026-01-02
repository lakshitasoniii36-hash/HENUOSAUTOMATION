'use client';

import Link from 'next/link';
import { 
  BookOpen, 
  Newspaper, 
  Plane, 
  GraduationCap, 
  Gamepad2, 
  BarChart3,
  type LucideIcon
} from 'lucide-react';
import type { IconName } from '@/lib/agents';

interface AgentCardProps {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  gradient: string;
}

const iconMap: Record<IconName, LucideIcon> = {
  BookOpen,
  Newspaper,
  Plane,
  GraduationCap,
  Chess: Gamepad2, // Using Gamepad2 as Chess icon is not available in lucide-react
  BarChart3,
};

export default function AgentCard({ id, name, description, icon, gradient }: AgentCardProps) {
  const Icon = iconMap[icon];
  return (
    <Link href={`/automations/${id}`}>
      <div className="
        group relative h-full p-6 rounded-2xl
        backdrop-blur-xl bg-slate-900/50 border border-slate-700/50
        transition-all duration-500 cursor-pointer
        hover:bg-slate-800/60 hover:border-purple-500/50 hover:scale-[1.03]
        hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]
        before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-purple-500/0 before:to-transparent before:opacity-0 before:transition-opacity before:duration-500
        hover:before:opacity-100
      ">
        {/* Gradient overlay */}
        <div className={`absolute inset-0 rounded-2xl ${gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-slate-700/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-6 h-6 text-purple-300" />
            </div>
            <h3 className="text-xl font-semibold text-slate-100 mb-2">{name}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
          </div>
          
          <div className="mt-auto pt-4">
            <span className="
              inline-flex items-center gap-2 text-sm font-medium text-purple-300
              group-hover:text-purple-200 transition-colors
            ">
              Explore Automation
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

