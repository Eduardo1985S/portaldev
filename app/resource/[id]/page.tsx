"use client";

import React, { use } from 'react';
import Link from 'next/link';
import { Icon } from '../../../components/Icon';
import { MOCK_RESOURCES } from '../../../constants';

export default function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const resource = MOCK_RESOURCES.find(r => r.id === id) || MOCK_RESOURCES[0];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-brand-500">Início</Link>
        <Icon name="chevron_right" className="text-sm" />
        <Link href="/resources" className="hover:text-brand-500">Recursos</Link>
        <Icon name="chevron_right" className="text-sm" />
        <span className="text-white">{resource.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-display">
                {resource.title}
              </h1>
              <span className="bg-brand-500/10 text-brand-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-brand-500/20">Novo</span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {[
                // Fix: use correct localized level values for comparison
                { icon: 'signal_cellular_alt', label: resource.level === 'Intermediário' ? 'Intermediário' : resource.level === 'Avançado' ? 'Avançado' : 'Iniciante' },
                { icon: 'schedule', label: resource.duration.replace('Hours', 'Horas').replace('Min Read', 'min de leitura') },
                { icon: 'code', label: 'React 18' },
                // Fix: use optional chaining for stats property which was added to Resource type in types.ts
                { icon: 'video_library', label: `${resource.stats?.lessons || 24} Aulas` }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-surface-border">
                  <Icon name={item.icon} className="text-brand-500 text-lg" />
                  <span className="text-sm font-medium text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 group shadow-2xl">
            <img src={resource.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand-600/40 group-hover:scale-110 transition-transform">
                <Icon name="play_arrow" className="text-4xl" fill={true} />
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="space-y-4">
                <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden relative">
                  <div className="absolute top-0 left-0 h-full w-1/4 bg-brand-600 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between text-white text-xs font-mono">
                  <span>00:37</span>
                  <span>02:23</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-b border-surface-border flex gap-8">
              <button className="pb-4 border-b-2 border-brand-500 text-brand-500 font-bold">Visão Geral</button>
              <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-white transition-colors">Currículo</button>
              <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-white transition-colors">Avaliações</button>
            </div>
            <div className="text-slate-400 leading-relaxed space-y-4">
              <p className="text-lg">Leve suas habilidades de React para o próximo nível dominando os padrões usados pelas melhores equipes de engenharia. Este curso aprofunda na arquitetura de componentes escaláveis que são reutilizáveis, sustentáveis e altamente performáticos.</p>
              <p>Iremos além do básico de hooks e props para explorar sistemas de design complexos e orquestração de gerenciamento de estado.</p>
            </div>

            <div className="bg-surface-card p-8 rounded-2xl border border-surface-border">
              <h3 className="text-xl font-bold mb-6 text-white font-display">O que você vai aprender</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Compound Components para APIs flexíveis',
                  'Técnicas avançadas de Render Prop',
                  'Padrões de State Reducer para usuários avançados',
                  'Prop Collections e Getters',
                  'Control Props para sincronização de estado interno',
                  'High-order components vs Hooks'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Icon name="check_circle" className="text-emerald-500" fill={true} />
                    <span className="text-sm font-medium text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 bg-surface-card border border-surface-border p-6 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex flex-col">
                {/* Fix: use resource.price which was added to Resource type in types.ts */}
                <span className="text-3xl font-bold text-white">{resource.isFree ? 'Grátis' : (resource.price || 'Grátis')}</span>
                <span className="text-xs text-slate-500 uppercase tracking-tighter">Compra única</span>
              </div>
              {!resource.isFree && (
                <div className="bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded text-xs font-bold">20% DE DESCONTO</div>
              )}
            </div>
            <div className="space-y-3">
              <button className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-600/20">
                <Icon name="school" />
                Começar a Aprender
              </button>
              <button className="w-full bg-surface-hover hover:bg-surface-border text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-surface-border">
                <Icon name="bookmark" />
                Salvar na Biblioteca
              </button>
            </div>
            <div className="mt-8 space-y-4 text-sm border-t border-surface-border pt-6">
              {[
                { icon: 'download', label: 'Recursos', val: '12 Arquivos' },
                { icon: 'desktop_windows', label: 'Acesso', val: 'Vitalício' },
                { icon: 'badge', label: 'Certificado', val: 'Incluso' }
              ].map((row, idx) => (
                <div key={idx} className="flex items-center justify-between text-slate-400">
                  <div className="flex items-center gap-2">
                    <Icon name={row.icon} className="text-lg" />
                    <span>{row.label}</span>
                  </div>
                  <span className="font-bold text-white">{row.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-card border border-surface-border p-6 rounded-2xl">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Instrutor</h4>
            <div className="flex items-center gap-4 mb-4">
              <img src={resource.author.avatar} className="size-14 rounded-full border-2 border-surface-border" alt="" />
              <div>
                <h5 className="font-bold text-lg text-white font-display">{resource.author.name}</h5>
                <p className="text-sm text-slate-500">{resource.author.role}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Arquiteto frontend veterano com mais de 12 anos de experiência construindo aplicações escaláveis.
            </p>
            <div className="flex gap-2">
              {['public', 'link', 'terminal'].map(icon => (
                <button key={icon} className="flex-1 bg-surface-hover p-2 rounded-lg text-slate-500 hover:text-brand-500 transition-colors flex justify-center border border-surface-border">
                  <Icon name={icon} />
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
