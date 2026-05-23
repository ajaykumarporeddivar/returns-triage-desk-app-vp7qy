'use client';

import { AppSidebar } from '@/components/layout';
import {
  FilePlus,
  LayoutDashboard,
  BarChart2,
  Settings,
  LucideIcon
} from 'lucide-react';
import React from 'react';

interface NavItem {
  icon: React.ReactElement<LucideIcon>;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: <FilePlus size={16} />, label: 'New Return', href: '/dashboard/intake' },
  { icon: <LayoutDashboard size={16} />, label: 'Triage Dashboard', href: '/dashboard/triage-dashboard' },
  { icon: <BarChart2 size={16} />, label: 'Reports', href: '/dashboard/reporting' },
  { icon: <Settings size={16} />, label: 'Settings', href: '/dashboard/settings' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="Returns Triage Desk" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}