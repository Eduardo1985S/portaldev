"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import { RESOURCE_CATEGORIES } from '../../constants';
import { getDbResources } from '@/app/actions/resourceActions';

interface ResourceListProps {
  userRole: string | null;
}

export default function ResourceList({ userRole }: ResourceListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [dbResources, setDbResources] = useState<any[]>([]);

  useEffect(() => {
    getDbResources().then(setDbResources);
  }, []);

  const isAdmin = userRole === 'professor';

  const allResources = useMemo(() => {
    return dbResources;
  }, [dbResources]);

  const filteredResources = useMemo(() => {
    return allResources.filter(r => {
      if (selectedCategory && r.category !== selectedCategory) return false;
      if (selectedType && r.type !== selectedType) return false;
      if (selectedLevel && r.level !== selectedLevel) return false;
      return true;
    });
  }, [selectedCategory, selectedType, selectedLevel]);

  const activeCategory = RESOURCE_CATEGORIES.find(c => c.id === selectedCategory);
  const hasFilters = selectedCategory || selectedType || selectedLevel;

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedType(null);
    setSelectedLevel(null);
  };

  return (
    <div className="max-w-[1440px] mx-auto flex gap-8 px-6 py-8">
      {/* Sidebar Filters */}
      <aside className="w-64 flex-shrink-0 hidden md:flex flex-col gap-8">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Tipo de Recurso</h3>
          <div className="flex flex-col gap-1">
            {[
              { label: 'Todos os Tipos', value: null, icon: 'apps' },
              { label: 'Materiais / PDF', value: 'Material', icon: 'article' },
              { label: 'Vídeo-Aulas', value: 'Video', icon: 'play_circle' },
              { label: 'Laboratórios', value: 'Lab', icon: 'science' },
            ].map((type) => (
              <button
                key={type.label}
                onClick={() => setSelectedType(type.value)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                  selectedType === type.value ? 'bg-brand-600/10 text-brand-500' : 'text-slate-400 hover:bg-surface-card hover:text-white'
                }`}
              >
                <Icon name={type.icon} className="text-lg" />
                <span className="text-sm font-medium">{type.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Matérias</h3>
          <div className="flex flex-col gap-1 max-h-[400px] overflow-y-auto pr-1">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                !selectedCategory ? 'bg-brand-600/10 text-brand-500' : 'text-slate-400 hover:bg-surface-card hover:text-white'
              }`}
            >
              <Icon name="grid_view" className="text-lg" />
              <span className="text-sm font-medium">Todas</span>
            </button>
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                  selectedCategory === cat.id ? 'bg-brand-600/10 text-brand-500' : 'text-slate-400 hover:bg-surface-card hover:text-white'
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
                onClick={() => setSelectedLevel(selectedLevel === lvl ? null : lvl)}
                className={`w-full text-left px-3 py-2 rounded-lg border text-sm transition-colors ${
                  selectedLevel === lvl
                    ? 'border-brand-600 bg-brand-600/5 text-brand-500'
                    : 'border-surface-border hover:border-brand-600 text-slate-400 hover:text-white'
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
              <h1 className="text-4xl font-bold tracking-tight mb-2 text-white font-display">
                {activeCategory ? activeCategory.name : 'Todos os Materiais'}
              </h1>
              <p className="text-slate-400">
                {activeCategory
                  ? `Recursos de ${activeCategory.name} para seu aprendizado.`
                  : 'Descubra materiais, vídeos e laboratórios curados pelos professores.'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link
                  href="/resources/create"
                  className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-sm font-bold transition-colors"
                >
                  <Icon name="add" className="text-lg" />
                  Novo Material
                </Link>
              )}
            </div>
          </div>

          {hasFilters && (
            <div className="flex gap-2 flex-wrap items-center">
              {selectedCategory && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-600 text-white text-xs font-bold uppercase rounded-full">
                  {activeCategory?.name}
                  <button onClick={() => setSelectedCategory(null)} className="material-symbols-outlined text-sm leading-none">close</button>
                </span>
              )}
              {selectedType && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-border text-slate-300 text-xs font-bold uppercase rounded-full">
                  {selectedType === 'Material' ? 'PDF' : selectedType === 'Video' ? 'Vídeo' : 'Lab'}
                  <button onClick={() => setSelectedType(null)} className="material-symbols-outlined text-sm leading-none">close</button>
                </span>
              )}
              {selectedLevel && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-border text-slate-300 text-xs font-bold uppercase rounded-full">
                  {selectedLevel}
                  <button onClick={() => setSelectedLevel(null)} className="material-symbols-outlined text-sm leading-none">close</button>
                </span>
              )}
              <button onClick={clearFilters} className="text-xs text-brand-500 font-bold uppercase hover:underline">
                Limpar Filtros
              </button>
            </div>
          )}
        </div>

        {filteredResources.length === 0 ? (
          <div className="text-center py-20">
            <Icon name="search_off" className="text-5xl text-slate-600 mb-4" />
            <p className="text-white font-bold text-lg mb-1">Conteúdo em desenvolvimento</p>
            <p className="text-slate-400">Slides e apostilas das unidades em breve por aqui. Enquanto isso, peça o material ao professor em sala de aula.</p>
            <button onClick={clearFilters} className="mt-4 text-brand-500 hover:underline font-medium">
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredResources.map((resource) => {
              const catInfo = RESOURCE_CATEGORIES.find(c => c.id === resource.category);
              return (
                <div key={resource.id} className="group flex flex-col bg-surface-card border border-surface-border rounded-xl overflow-hidden hover:border-brand-600/50 transition-all hover:-translate-y-1">
                  <Link href={`/resource/${resource.id}`}>
                    <div className="relative h-48 w-full bg-slate-800">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                      {resource.thumbnail ? (
                        <img
                          src={resource.thumbnail}
                          alt={resource.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <Icon name={catInfo?.icon || 'article'} className="text-6xl text-slate-600" />
                        </div>
                      )}
                      <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-white/20 z-20">
                        {resource.type === 'Video' ? 'VÍDEO' : resource.type === 'Material' ? 'MATERIAL' : 'LABORATÓRIO'}
                      </span>
                      {catInfo && (
                        <span className="absolute top-3 left-3 bg-brand-600/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                          {catInfo.name}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex gap-2 mb-3">
                        <span className="text-[10px] font-bold text-brand-500 uppercase">{resource.level}</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">•</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{resource.duration}</span>
                      </div>
                      <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-brand-500 transition-colors text-white font-display">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                        {resource.description}
                      </p>
                      <div className="mt-auto flex items-center pt-4 border-t border-surface-border">
                        <div className="flex items-center gap-2">
                          <img src={resource.author.avatar} className="size-6 rounded-full" alt="" />
                          <span className="text-xs text-slate-500">{resource.author.name}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-slate-500 italic">
            Mostrando {filteredResources.length} de {allResources.length} recursos
          </p>
        </div>
      </div>
    </div>
  );
}
