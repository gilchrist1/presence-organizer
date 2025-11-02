'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, FileText, CheckSquare, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  {
    name: 'Rapports & Dashboard',
    href: '/',
    icon: BarChart3,
    description: 'Suivi temps réel, exports',
  },
  {
    name: 'Sessions',
    href: '/sessions',
    icon: Calendar,
    description: 'Création & gestion',
  },
  {
    name: 'Contrôle en direct',
    href: '/controle',
    icon: CheckSquare,
    description: 'Vérification continue',
  },
  {
    name: "Formulaires d'évaluation",
    href: '/formulaires',
    icon: FileText,
    description: 'Création et analyse',
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="fixed left-0 top-0 h-screen w-64 border-r bg-white p-6 flex flex-col">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-12 group">
        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
          <div className="grid grid-cols-3 gap-0.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-white rounded-full" />
            ))}
          </div>
        </div>
        <span className="text-xl font-bold">Present</span>
      </Link>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        <p className="text-xs font-semibold text-gray-500 mb-3 px-3">
          NAVIGATION
        </p>
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-start gap-3 px-3 py-3 rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-black text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-black'
              )}
            >
              <item.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className={cn('text-sm font-medium', isActive && 'text-white')}>
                  {item.name}
                </p>
                <p className={cn('text-xs', isActive ? 'text-gray-300' : 'text-gray-500')}>
                  {item.description}
                </p>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Session active */}
      <div className="mt-auto">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
          <p className="text-sm font-semibold mb-1">Session active</p>
          <p className="text-xs text-gray-600 mb-3">Formation Sécurité Web</p>
          <div className="flex gap-2">
            <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">
              En cours
            </span>
            <button className="text-xs text-gray-600 hover:text-black font-medium transition-colors">
              Voir détails
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}