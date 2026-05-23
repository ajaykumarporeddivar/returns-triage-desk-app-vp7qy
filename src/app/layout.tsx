import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Returns Triage Desk — Prioritized Returns for Shopify',
  description: 'Returns Triage Desk transforms messy Shopify return requests into a prioritized, actionable queue, empowering e-commerce operations managers to reduce margin loss and streamline workflows.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        {/* Demo Mode Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <p>⚡ Demo Mode — Returns Triage Desk · Built with NEXUS OS</p>
          <Link href="/dashboard" className="text-zinc-300 hover:text-white transition-colors">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9"> {/* Offset for the fixed banner */}
          {children}
        </div>
      </body>
    </html>
  );
}