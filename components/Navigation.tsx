'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Cpu, Mail } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Automations', icon: Sparkles },
  { href: '/henu-os', label: 'HENU OS', icon: Cpu },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 right-0 z-50 p-6">
      <div className="flex gap-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href === '/' && pathname === '/');
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group relative px-6 py-3 rounded-xl
                backdrop-blur-xl bg-slate-900/50 border border-slate-700/50
                text-slate-300 transition-all duration-500
                hover:bg-slate-800/60 hover:border-purple-500/50 hover:text-purple-300
                hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]
                ${isActive ? 'bg-purple-900/40 border-purple-500/60 text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.3)]' : ''}
              `}
            >
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {isActive && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent pointer-events-none" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

