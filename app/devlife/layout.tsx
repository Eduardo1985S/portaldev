import React from 'react';
import { Icon } from '@/components/Icon';

export default function DevLifeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="size-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/20">
            <Icon name="auto_awesome" fill={true} />
          </div>
          <div>
            <h1 className="text-white text-3xl sm:text-4xl font-black font-display tracking-tight">DevLife</h1>
            <p className="text-slate-500 text-sm uppercase font-bold tracking-widest">Feed Exclusivo dos Alunos</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
