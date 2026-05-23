import { Inter } from 'next/font/google';
import Link from 'next/link';
import {
  FilePlus,
  LayoutDashboard,
  BarChart2,
  Lock,
  Star,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Returns Triage Desk — Automate Shopify Returns, Boost Your Margins',
  description: 'Returns Triage Desk transforms messy Shopify return requests into a prioritized, actionable queue for e-commerce operations managers.',
};

export default function HomePage() {
  return (
    <div className={`relative ${inter.className}`}>
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-zinc-100 py-4">
        <div className="container mx-auto flex items-center justify-between px-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="size-8 bg-zinc-900 rounded-lg" />
            <span className="text-xl font-bold text-zinc-900">Returns Triage Desk</span>
          </Link>
          <div className="flex items-center space-x-