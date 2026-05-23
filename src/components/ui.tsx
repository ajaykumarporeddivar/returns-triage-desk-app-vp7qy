'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Loader2, ChevronUp, ChevronDown, Plus, X, Search, FileText, LayoutDashboard, BarChart2, Settings,
  SquareDashedKanban, AlertTriangle, Info, CheckCircle, CircleX, Home, ShoppingBag, Truck, DollarSign, Archive, Eye
} from 'lucide-react';
import Link from 'next/link';

// Utility function for conditional class names
export function cn(...inputs: Parameters<typeof clsx>): string {
  return twMerge(clsx(inputs));
}

// Spinner Component
export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('h-4 w-4 animate-spin', className)} />;
}

// Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  className,
  href,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const sizeStyles = {
    sm: 'h-8 px-3 text-sm rounded-md',
    md: 'h-10 px-4 text-sm rounded-lg',
    lg: 'h-12 px-6 text-base rounded-lg',
  };
  const variantStyles = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-700 focus-visible:ring-zinc-950',
    secondary: 'bg-zinc-100 text-zinc-900 border border-zinc-200 hover:bg-zinc-200 focus-visible:ring-zinc-950',
    outline: 'border border-zinc-200 bg-white hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-zinc-950',
    ghost: 'hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-zinc-950',
    danger: 'bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-600',
  };

  const content = (
    <>
      {loading && <Spinner className="mr-2" />}
      {children}
    </>
  );

  const buttonClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={buttonClasses} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
      {...props}
    >
      {content}
    </button>
  );
}

// Card Components
export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('bg-white border border-zinc-200 rounded-xl shadow-sm', className)}>{children}</div>;
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)}>{children}</div>;
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return <h3 className={cn('text-lg font-bold text-zinc-900 tracking-tight', className)}>{children}</h3>;
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6 pt-0', className)}>{children}</div>;
}

// Badge Component
export function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' }) {
  const styles = {
    default: 'bg-zinc-100 text-zinc-800',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-600 border border-amber-200',
    error: 'bg-red-50 text-red-600 border border-red-200',
    info: 'bg-sky-50 text-sky-600 border border-sky-200',
    purple: 'bg-purple-50 text-purple-600 border border-purple-200',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', styles[variant])}>
      {children}
    </span>
  );
}

// Input Component
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, icon, className, id, type = 'text', ...props }: InputProps) {
  const inputId = id || React.useId();
  return (
    <div className="grid w-full items-center gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-zinc-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-zinc-400">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          type={type}
          className={cn(
            'flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            icon ? 'pl-10' : 'pl-3',
            error && 'border-red-500 focus-visible:ring-red-500',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}

// Avatar Component
interface AvatarProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    'bg-red-200 text-red-800',
    'bg-blue-200 text-blue-800',
    'bg-green-200 text-green-800',
    'bg-yellow-200 text-yellow-800',
    'bg-purple-200 text-purple-800',
    'bg-indigo-200 text-indigo-800',
  ];

  const hash = name.charCodeAt(0) % colors.length;
  const bgColor = colors[hash];

  const sizeClasses = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center rounded-full font-semibold', bgColor, sizeClasses[size], className)}>
      {initials}
    </div>
  );
}

// StatCard Component
interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  sparkline?: number[];
}

export function StatCard({ title, value, change, changeType = 'neutral', icon, sparkline }: StatCardProps) {
  const changeColor = {
    up: 'text-emerald-600',
    down: 'text-red-500',
    neutral: 'text-zinc-500',
  };

  const renderSparkline = (data: number[]) => {
    if (data.length < 2) return null;

    const width = 40;
    const height = 20;
    const padding = 2;

    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);

    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * (width - 2 * padding) + padding;
      let y = height - padding; // Default to bottom if min/max are same

      if (maxVal !== minVal) {
        y = height - ((val - minVal) / (maxVal - minVal)) * (height - 2 * padding) - padding;
      }
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="ml-2">
        <polyline
          fill="none"
          stroke="currentColor" // Use current color for sparkline to match text
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">{title}</p>
          <p className="text-2xl font-bold text-zinc-900 mt-1">{value}</p>
        </div>
        {icon && <div className="text-zinc-400">{icon}</div>}
      </div>
      {(change || sparkline) && (
        <div className="mt-4 flex items-center text-sm">
          {change && (
            <div className={cn('flex items-center font-medium', changeColor[changeType || 'neutral'])}>
              {changeType === 'up' && <ChevronUp className="h-4 w-4 mr-1" />}
              {changeType === 'down' && <ChevronDown className="h-4 w-4 mr-1" />}
              {change}
            </div>
          )}
          {sparkline && <div className={changeColor[changeType || 'neutral']}>{renderSparkline(sparkline)}</div>}
        </div>
      )}
    </Card>
  );
}

// Modal Component
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose]);

  const handleOverlayClick = useCallback((event: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      onClose();
    }
  }, [onClose]);

  if (!open) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadein" onClick={handleOverlayClick}>
      <div ref={modalRef} className={cn('bg-white rounded-2xl shadow-xl animate-slideup w-full', sizeClasses[size])}>
        <div className="flex items-center justify-between p-6 border-b border-zinc-200">
          <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal">
            <X className="h-5 w-5 text-zinc-500" />
          </Button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// EmptyState Component
interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode; // Can be a button or any ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white border border-dashed border-zinc-200 rounded-xl shadow-sm">
      <div className="p-3 bg-zinc-100 rounded-xl text-zinc-500 mb-4">
        {React.cloneElement(icon as React.ReactElement, { className: 'h-8 w-8' })}
      </div>
      <h3 className="text-lg font-bold text-zinc-900 tracking-tight mb-2">{title}</h3>
      <p className="text-zinc-600 max-w-md mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}

// Table Component
interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
}

export function Table<T extends { id: string | number }>({ columns, data, onRowClick }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 shadow-sm bg-white">
      <table className="min-w-full divide-y divide-zinc-200">
        <thead className="bg-zinc-50">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={cn(
                'group',
                index % 2 === 0 ? 'bg-white' : 'bg-zinc-50',
                onRowClick && 'cursor-pointer hover:bg-zinc-100 transition-colors'
              )}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600"
                >
                  {column.render ? column.render(row) : (row as any)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}