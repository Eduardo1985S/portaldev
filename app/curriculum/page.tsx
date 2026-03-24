"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import { CURRICULUM_DATA, WEEKS_PER_TERM } from '../../constants';

export default function CurriculumPage() {
  const [activeTab, setActiveTab] = useState<1 | 2 | 3 | 4>(1);

  const getSubjectsByTerm = (term: 1 | 2 | 3 | 4) => {
    const result: { id: string; module: string; subject: string; hours: number; hoursPerWeek: number }[] = [];
    CURRICULUM_DATA.forEach(module => {
      module.subjects.forEach(sub => {
        const termKey = `t${term}` as keyof typeof sub.hours;
        if (sub.hours[termKey]) {
          const h = sub.hours[termKey] as number;
          result.push({
            id: sub.id,
            module: module.name,
            subject: sub.name,
            hours: h,
            hoursPerWeek: Math.round((h / WEEKS_PER_TERM) * 10) / 10
          });
        }
      });
    });
    return result;
  };

  const termSubjects = getSubjectsByTerm(activeTab);
  const termTotal = termSubjects.reduce((acc, s) => acc + s.hours, 0);

  const terms = [1, 2, 3, 4] as const;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase tracking-[0.2em]">
            Formação Completa
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight">
            Grade <span className="text-brand-500">Curricular</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-lg">
            Estrutura acadêmica completa focada em tecnologia, inovação e desenvolvimento de software profissional.
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Carga Horária Total</span>
            <span className="text-2xl font-black text-white">{CURRICULUM_DATA.reduce((acc, m) => acc + m.subjects.reduce((a, s) => a + s.hours.total, 0), 0)}h</span>
          </div>
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Módulos</span>
            <span className="text-2xl font-black text-brand-500">{String(CURRICULUM_DATA.length).padStart(2, '0')}</span>
          </div>
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Semanas/Período</span>
            <span className="text-2xl font-black text-accent-green">{WEEKS_PER_TERM}</span>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <section>
          <h3 className="text-white text-xl font-bold mb-6 font-display flex items-center gap-2">
            <Icon name="calendar_month" className="text-brand-500" />
            Visão por Período
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-surface-dark border border-surface-border p-1 rounded-2xl">
            {terms.map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`py-3 px-6 rounded-xl font-bold text-sm transition-all ${
                  activeTab === t 
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' 
                  : 'text-slate-500 hover:text-white hover:bg-surface-card'
                }`}
              >
                {t}º Período
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {termSubjects.map((item, idx) => (
              <Link 
                href={`/subject/${item.id}`}
                key={idx} 
                className="bg-surface-card border border-surface-border p-6 rounded-2xl group hover:border-brand-500/50 transition-all flex items-center justify-between cursor-pointer"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">{item.module}</span>
                  <h4 className="text-white font-bold text-lg font-display group-hover:text-brand-400 transition-colors">{item.subject}</h4>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-black text-accent-green">{item.hoursPerWeek}h</span>
                    <span className="text-[10px] font-medium text-slate-500 uppercase">/ semana</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-black text-white">{item.hours}h</span>
                    <span className="text-[10px] font-medium text-slate-500 uppercase">Total</span>
                  </div>
                </div>
              </Link>
            ))}
            <div className="bg-brand-600/10 border border-brand-600/20 p-6 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-white font-bold text-lg">Total do Período</span>
                <span className="text-slate-400 text-sm ml-2">({WEEKS_PER_TERM} semanas)</span>
              </div>
              <span className="text-3xl font-black text-brand-500">{termTotal}h</span>
            </div>
          </div>

          <div className="bg-surface-card border border-surface-border rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-600/5 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>
            <h3 className="text-white text-xl font-bold mb-6 font-display">Resumo por Módulo</h3>
            <div className="space-y-8">
              {CURRICULUM_DATA.map((module, idx) => {
                const totalModuleHours = module.subjects.reduce((acc, sub) => acc + sub.hours.total, 0);
                return (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`size-10 rounded-xl flex items-center justify-center ${
                          idx === 0 ? 'bg-blue-500/10 text-blue-500' : idx === 1 ? 'bg-purple-500/10 text-purple-500' : 'bg-emerald-500/10 text-emerald-500'
                        }`}>
                          <Icon name={idx === 0 ? 'school' : idx === 1 ? 'code' : 'verified'} fill={true} />
                        </div>
                        <span className="text-white font-bold font-display">{module.name}</span>
                      </div>
                      <span className="text-sm font-black text-slate-400">{totalModuleHours}h</span>
                    </div>
                    <div className="h-2 w-full bg-surface-dark rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-purple-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${(totalModuleHours/800)*100}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-12 pt-8 border-t border-surface-border">
              <div className="flex items-center gap-4 mb-6">
                 <Icon name="info" className="text-slate-500" />
                 <p className="text-sm text-slate-500 leading-relaxed italic">
                   Legislação: Lei Federal nº 9394/96 - Decreto Federal nº 5154/04 - Resolução CNE/CP nº 1/2021
                 </p>
              </div>
              <button className="w-full py-4 bg-surface-dark text-white font-bold rounded-2xl border border-surface-border hover:bg-surface-hover transition-all flex items-center justify-center gap-3 group">
                <Icon name="download" className="group-hover:translate-y-1 transition-transform" />
                Baixar Grade em PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
