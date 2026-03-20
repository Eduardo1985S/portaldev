"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import { MOCK_RESOURCES } from '../../constants';
// Optional: import { Button, Tag } from 'antd'; // Can be added for more components later

export default function ResourceListPage() {
  const [filter, setFilter] = useState('Todos');

  return (
    <div className="max-w-[1440px] mx-auto flex gap-8 px-6 py-8">
      {/* Sidebar Filters */}
      <aside className="w-64 flex-shrink-0 hidden md:flex flex-col gap-8">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Tipo de Recurso</h3>
          <div className="flex flex-col gap-2">
            {[
              { label: 'Todos os Materiais', en: 'All Materials' },
              { label: 'Artigos', en: 'Articles' },
              { label: 'Cursos em Vídeo', en: 'Video Courses' },
              { label: 'Ferramentas & Apps', en: 'Tools & Apps' }
            ].map((type) => (
              <label key={type.en} className="flex items-center gap-3 group cursor-pointer">
                <input type="checkbox" className="rounded border-surface-border bg-surface-dark text-brand-600 focus:ring-brand-600" defaultChecked={type.en === 'All Materials'} />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{type.label}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Categorias</h3>
          <div className="flex flex-col gap-1">
            {[
              { name: 'Frameworks', icon: 'code', active: true },
              { name: 'DevOps', icon: 'cloud' },
              { name: 'Linguagens', icon: 'terminal' },
              { name: 'Design Systems', icon: 'palette' }
            ].map((cat) => (
              <button 
                key={cat.name} 
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  cat.active ? 'bg-brand-600/10 text-brand-500' : 'hover:bg-surface-card'
                }`}
              >
                <Icon name={cat.icon} className="text-lg" />
                <span className="text-sm font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Nível</h3>
          <div className="grid grid-cols-1 gap-2">
            {['Iniciante', 'Intermediário', 'Avançado'].map(lvl => (
              <button 
                key={lvl} 
                className={`w-full text-left px-3 py-2 rounded-lg border text-sm transition-colors ${
                  lvl === 'Intermediário' ? 'border-brand-600 bg-brand-600/5 text-brand-500' : 'border-surface-border hover:border-brand-600'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </section>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1">
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2 text-white font-display">Frameworks</h1>
              <p className="text-slate-400">Descubra recursos curados para desenvolvimento moderno.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-surface-card border border-surface-border rounded-lg p-1">
                <button className="p-1.5 rounded bg-surface-border text-white">
                  <Icon name="grid_view" className="text-xl" />
                </button>
                <button className="p-1.5 rounded text-slate-500 hover:text-white transition-colors">
                  <Icon name="view_list" className="text-xl" />
                </button>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-surface-card border border-surface-border rounded-lg text-sm font-medium hover:bg-surface-border transition-colors text-white">
                <Icon name="sort" className="text-lg" />
                Mais Populares
              </button>
            </div>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-600 text-white text-xs font-bold uppercase rounded-full">
              React <button className="material-symbols-outlined text-sm leading-none">close</button>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-border text-slate-300 text-xs font-bold uppercase rounded-full">
              Open Source <button className="material-symbols-outlined text-sm leading-none">close</button>
            </span>
            <button className="text-xs text-brand-500 font-bold uppercase hover:underline">Limpar Filtros</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {MOCK_RESOURCES.map((resource) => (
            <div key={resource.id} className="group flex flex-col bg-surface-card border border-surface-border rounded-xl overflow-hidden hover:border-brand-600/50 transition-all hover:-translate-y-1">
              <Link href={`/resource/${resource.id}`}>
                <div className="relative h-48 w-full bg-slate-800">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <img 
                    src={resource.thumbnail} 
                    alt={resource.title} 
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-white/20">
                    {/* Fix: use correct types for comparison 'Video', 'Material', 'Lab' */}
                    {resource.type === 'Video' ? 'CURSO' : resource.type === 'Material' ? 'ARTIGO' : 'FERRAMENTA'}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex gap-2 mb-3">
                    {/* Fix: use correct localized level values for comparison */}
                    <span className="text-[10px] font-bold text-brand-500 uppercase">{resource.level === 'Intermediário' ? 'INTERMEDIÁRIO' : resource.level === 'Avançado' ? 'AVANÇADO' : 'INICIANTE'}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">•</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{resource.duration.replace('Hours', 'Horas').replace('Min Read', 'min')}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-brand-500 transition-colors text-white font-display">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {resource.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-surface-border">
                    <div className="flex items-center gap-2">
                      <img src={resource.author.avatar} className="size-6 rounded-full" alt="" />
                      <span className="text-xs text-slate-500">{resource.author.name}</span>
                    </div>
                    <span className="text-sm font-bold text-white">
                      {/* Fix: ensure resource.price exists (added to Resource type in types.ts) */}
                      {resource.isFree ? <span className="text-brand-500">Grátis</span> : resource.price}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-surface-card border border-surface-border rounded-lg font-bold text-white hover:bg-surface-hover transition-colors flex items-center gap-2">
            Carregar Mais Recursos
            <Icon name="expand_more" />
          </button>
          <p className="text-sm text-slate-500 italic">Mostrando {MOCK_RESOURCES.length} recursos</p>
        </div>
      </div>
    </div>
  );
}
