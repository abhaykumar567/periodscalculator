'use client';
import React from 'react';
import { cn } from '@/lib/utils';

export const Button = ({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className={cn('rounded-xl bg-rose-600 px-4 py-2 text-white hover:bg-rose-700 disabled:opacity-50', className)} {...props} />
);

export const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn('w-full rounded-xl border border-rose-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-rose-300', className)} {...props} />
);

export const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('card p-5', className)} {...props} />
);

export const Tabs = ({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (v: string) => void; }) => (
  <div className='flex gap-2'>
    {tabs.map((t) => <button key={t} onClick={() => onChange(t)} className={cn('rounded-lg px-3 py-1 text-sm', active === t ? 'bg-rose-600 text-white' : 'bg-rose-100')}>{t}</button>)}
  </div>
);
