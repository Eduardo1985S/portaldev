"use client";

import React from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import { MOCK_USER, MOCK_RESOURCES } from '../../constants';

export default function DashboardPage() {
  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-surface-border bg-surface-dark flex flex-col justify-between p-4 shrink-0 hidden lg:flex">
        <div className="flex flex-col gap-6">
          <nav className="flex flex-col gap-2">
            {[
              { label: 'Painel', icon: 'dashboard', active: true },
              { label: 'Minha Biblioteca', icon: 'bookmark' },
              { label: 'Meus Cursos', icon: 'school' },
              { label: 'Comunidade', icon: 'groups' },
              { label: 'Configurações', icon: 'settings' }
            ].map(item => (
              <button 
                key={item.label}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  item.active ? 'bg-brand-600/10 text-brand-500' : 'text-slate-400 hover:bg-surface-card'
                }`}
              >
                <Icon name={item.icon} fill={item.active} />
                <p className="text-sm font-medium">{item.label}</p>
              </button>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <div className="p-4 bg-surface-card rounded-xl border border-surface-border">
            <p className="text-xs font-semibold text-brand-500 uppercase tracking-wider mb-2">Plano Pro</p>
            <p className="text-sm font-medium text-white mb-3 leading-snug">Tenha acesso ilimitado aos laboratórios.</p>
            <button className="w-full py-2 bg-brand-600 text-white text-xs font-bold rounded-lg hover:bg-brand-500 transition-all">Assinar Agora</button>
          </div>
          <div className="flex items-center gap-3 px-2">
            <img src={MOCK_USER.avatar} className="size-10 rounded-full border border-surface-border" alt="" />
            <div className="flex flex-col">
              <h1 className="text-sm font-bold text-white font-display">{MOCK_USER.name}</h1>
              <p className="text-slate-500 text-xs">{MOCK_USER.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-8">
          {/* Profile Header Section */}
          <section className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="flex gap-6 items-center">
              <div className="relative">
                <img src={MOCK_USER.avatar} className="size-24 rounded-2xl border-4 border-surface-border shadow-2xl object-cover" alt="" />
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 size-6 rounded-full border-4 border-surface-dark animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white font-display">{MOCK_USER.name}</h1>
                  <span className="px-2 py-0.5 bg-brand-500/10 text-brand-500 text-[10px] font-bold uppercase rounded tracking-wider border border-brand-500/20">Pro</span>
                </div>
                <p className="text-slate-400 text-lg font-medium">Desenvolvedor Fullstack | React, Go, AWS</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Icon name="star" className="text-lg" fill={true} />
                    <span className="text-sm font-bold">Arquiteto Sênior</span>
                  </div>
                  <div className="text-slate-700">•</div>
                  <div className="text-sm text-slate-500 font-medium">{MOCK_USER.xp}</div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2.5 bg-surface-card text-white text-sm font-bold rounded-xl border border-surface-border hover:bg-surface-hover transition-colors">Editar Perfil</button>
              <button className="px-5 py-2.5 bg-brand-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-600/20 hover:bg-brand-500 transition-all">Compartilhar Painel</button>
            </div>
          </section>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Horas Aprendidas', val: MOCK_USER.stats.hoursLearned.replace('h', 'h'), icon: 'schedule', trend: '+12% este mês', color: 'text-brand-500' },
              { label: 'Recursos Salvos', val: MOCK_USER.stats.bookmarkedCount, icon: 'bookmarks', trend: '+5% este mês', color: 'text-accent-blue' },
              // Fix: Changed from coursesCompleted to modulesCompleted as per User interface definition
              { label: 'Cursos Concluídos', val: MOCK_USER.stats.modulesCompleted, icon: 'task_alt', trend: 'Igual ao mês passado', color: 'text-emerald-500' }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col gap-3 rounded-2xl p-6 bg-surface-card border border-surface-border group hover:border-brand-600/30 transition-all">
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                  <Icon name={stat.icon} className={stat.color} />
                </div>
                <p className="tracking-tight text-3xl font-extrabold text-white leading-tight font-display">{stat.val}</p>
                <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend.includes('+') ? 'text-emerald-500' : 'text-slate-500'}`}>
                  <Icon name={stat.trend.includes('+') ? 'trending_up' : 'horizontal_rule'} className="text-sm" />
                  <span>{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold tracking-tight text-white font-display">Continue de onde parou</h3>
                  <Link href="/resources" className="text-brand-500 text-sm font-bold hover:underline">Ver todos os cursos</Link>
                </div>
                <div className="bg-surface-card rounded-2xl p-6 border border-surface-border flex flex-col md:flex-row gap-6 relative overflow-hidden group hover:border-brand-600/30 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600/5 rounded-bl-full -mr-10 -mt-10"></div>
                  <div className="size-20 bg-brand-600/20 rounded-xl flex items-center justify-center shrink-0">
                    <Icon name="architecture" className="text-4xl text-brand-500" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-lg font-bold text-white mb-1 font-display">Arquitetura de Sistemas Avançada</h4>
                    <p className="text-slate-500 text-sm mb-4">Módulo 4: Estratégias de Caching Distribuído</p>
                    <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden mb-2">
                      <div className="bg-brand-600 h-full w-[64%] rounded-full shadow-[0_0_8px_rgba(124,58,237,0.5)]"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-500 font-bold uppercase">64% Concluído</p>
                      <button className="flex items-center gap-2 text-brand-500 font-bold text-sm group-hover:gap-3 transition-all">
                        Continuar Curso <Icon name="arrow_forward" className="text-sm" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold tracking-tight text-white font-display">Recursos Recentes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MOCK_RESOURCES.slice(0, 2).map((r) => (
                    <div key={r.id} className="bg-surface-card border border-surface-border p-4 rounded-xl hover:border-brand-600/50 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-3">
                        <div className="size-10 bg-brand-600/10 text-brand-500 rounded-lg flex items-center justify-center">
                          <Icon name={r.category === 'Frontend' ? 'javascript' : 'description'} />
                        </div>
                        <Icon name="bookmark_added" className="text-slate-600 group-hover:text-brand-500" fill={true} />
                      </div>
                      <h5 className="font-bold text-sm text-white mb-1 group-hover:text-brand-500 transition-colors font-display">{r.title}</h5>
                      <p className="text-xs text-slate-500 mb-4 line-clamp-2">{r.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-600 uppercase">12 MAI</span>
                        <span className="px-2 py-0.5 bg-surface-dark text-[9px] font-bold rounded uppercase text-slate-500 border border-surface-border">{r.category === 'Frontend' ? 'FRONTEND' : r.category === 'Backend' ? 'BACKEND' : r.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold tracking-tight text-white font-display">Sugeridos para você</h3>
                <div className="flex flex-col gap-3">
                  {MOCK_RESOURCES.slice(2, 5).map((r) => (
                    <div key={r.id} className="flex gap-4 p-3 rounded-xl hover:bg-surface-card transition-colors cursor-pointer group border border-transparent hover:border-surface-border">
                      <div className="size-12 rounded-lg bg-surface-hover border border-surface-border shrink-0 flex items-center justify-center">
                        <Icon name="auto_awesome" className="text-brand-500" />
                      </div>
                      <div className="flex flex-col">
                        <h5 className="text-sm font-bold text-white leading-snug group-hover:text-brand-500 font-display">{r.title}</h5>
                        <p className="text-xs text-slate-500">Baseado na sua stack</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold tracking-tight text-white font-display">Níveis de Proficiência</h3>
                <div className="bg-surface-card p-5 rounded-2xl border border-surface-border flex flex-col gap-4">
                  {MOCK_USER.proficiency.map((p) => (
                    <div key={p.name} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                        <span className="text-white">{p.name === 'AWS / Cloud' ? 'AWS / Nuvem' : p.name}</span>
                        <span className="text-brand-500">{p.level === 'Advanced' ? 'Avançado' : p.level === 'Intermediate' ? 'Intermediário' : p.level === 'Expert' ? 'Especialista' : p.level}</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-dark rounded-full">
                        <div 
                          className={`h-full ${p.color} rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(139,92,246,0.3)]`} 
                          style={{ width: `${p.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
