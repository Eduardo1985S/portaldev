import React from 'react';

export default function ForumLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-dark pb-32">
      {/* Forum Header Banner */}
      <div className="bg-surface-card border-b border-surface-border pt-16 pb-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="size-16 rounded-2xl bg-brand-600/20 text-brand-500 border border-brand-500/30 flex items-center justify-center shadow-lg shadow-brand-500/10">
              <span className="material-symbols-outlined text-3xl">forum</span>
            </div>
            <div>
              <h1 className="text-white text-4xl font-display font-black tracking-tight">Comunidade</h1>
              <p className="text-slate-400 mt-1">Compartilhe ideias, tire dúvidas e conecte-se com os Devs.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Forum Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
