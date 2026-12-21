"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import {
  PLANO_PDF_URL,
  TOTAL_HORAS,
  UNIDADES,
  horasDoSemestre,
  tituloUnidade,
  unidadesDoSemestre,
} from '../../lib/planoCurso';

const SEMESTRES = [1, 2, 3, 4] as const;

export default function CurriculumPage() {
  const [semestre, setSemestre] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [busca, setBusca] = useState('');

  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return UNIDADES.filter((u) => {
      if (semestre !== 0 && u.semestre !== semestre) return false;
      if (!termo) return true;
      const texto = [u.nome, u.parte ?? '', u.ementa, ...u.topicos].join(' ').toLowerCase();
      return texto.includes(termo);
    });
  }, [semestre, busca]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase tracking-[0.2em]">
            Técnico em Desenvolvimento de Sistemas · SENAI em parceria com o SESI
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight">
            Plano de <span className="text-brand-500">curso</span>
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg">
            As 17 unidades curriculares do plano oficial, com as capacidades que você
            desenvolve em cada uma e a previsão das 20 semanas de cada semestre.
          </p>
          <a
            href={PLANO_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 bg-surface-card border border-surface-border hover:border-brand-500/50 text-white font-bold rounded-2xl transition-all"
          >
            <Icon name="picture_as_pdf" className="text-brand-500" />
            Plano de curso oficial (PDF)
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Carga horária total</span>
            <span className="text-2xl font-black text-white">{TOTAL_HORAS.toLocaleString('pt-BR')}h</span>
          </div>
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Unidades curriculares</span>
            <span className="text-2xl font-black text-brand-500">{UNIDADES.length}</span>
          </div>
          <div className="bg-surface-card border border-surface-border p-4 rounded-2xl flex flex-col gap-1">
            <span className="text-slate-500 text-[10px] font-bold uppercase">Por semestre</span>
            <span className="text-2xl font-black text-accent-green">{horasDoSemestre(1)}h</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-10">
        <div className="grid grid-cols-5 gap-2 bg-surface-dark border border-surface-border p-1 rounded-2xl flex-1">
          <button
            onClick={() => setSemestre(0)}
            className={`py-3 px-2 rounded-xl font-bold text-sm transition-all min-h-[44px] ${semestre === 0 ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' : 'text-slate-500 hover:text-white hover:bg-surface-card'}`}
          >
            Todos
          </button>
          {SEMESTRES.map((s) => (
            <button
              key={s}
              onClick={() => setSemestre(s)}
              className={`py-3 px-2 rounded-xl font-bold text-sm transition-all min-h-[44px] ${semestre === s ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' : 'text-slate-500 hover:text-white hover:bg-surface-card'}`}
            >
              {s}º sem.
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 bg-surface-card border border-surface-border rounded-2xl px-4 min-h-[52px] lg:w-80">
          <Icon name="search" className="text-slate-500" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar unidade ou tema…"
            className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
            aria-label="Buscar unidade curricular"
          />
        </label>
      </div>

      {visiveis.length === 0 ? (
        <div className="border border-dashed border-surface-border rounded-3xl p-10 text-center text-slate-400">
          Nenhuma unidade encontrada com esse filtro.
        </div>
      ) : (
        SEMESTRES.filter((s) => semestre === 0 || semestre === s).map((s) => {
          const doSemestre = visiveis.filter((u) => u.semestre === s);
          if (doSemestre.length === 0) return null;
          return (
            <section key={s} className="mb-12">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-5">
                <h2 className="text-white text-2xl font-black font-display">{s}º semestre</h2>
                <span className="text-slate-500 text-sm font-bold">
                  {horasDoSemestre(s)}h · {unidadesDoSemestre(s).length} unidades · 20 semanas
                  {s === 4 ? ' · mapa de semanas em construção' : ''}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {doSemestre.map((u) => (
                  <Link
                    key={u.slug}
                    href={`/curriculum/${u.slug}`}
                    className="bg-surface-card border border-surface-border p-6 rounded-3xl group hover:border-brand-500/50 transition-all flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-white font-bold text-lg font-display group-hover:text-brand-400 transition-colors">
                        {tituloUnidade(u)}
                      </h3>
                      <span className="shrink-0 text-xl font-black text-accent-green">{u.horas}h</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{u.ementa}</p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-1">
                      <span className="px-2 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase rounded-md">
                        {u.tecnicas.length} capacidades técnicas
                      </span>
                      <span className="px-2 py-1 bg-surface-dark border border-surface-border text-slate-400 text-[10px] font-bold uppercase rounded-md">
                        {u.semanas.length > 0 ? 'Previsão de 20 semanas' : 'Semanas em construção'}
                      </span>
                      <span className="px-2 py-1 bg-surface-dark border border-surface-border text-slate-400 text-[10px] font-bold uppercase rounded-md">
                        Plano oficial, p. {u.paginaPlano}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })
      )}

      <p className="text-slate-500 text-sm leading-relaxed">
        Unidades divididas em partes (Back-End, Front-End, Dispositivos Móveis e Projetos de
        Software) são uma unidade só no plano oficial: as capacidades técnicas seguem a numeração
        original em sequência e as socioemocionais valem para a unidade inteira. O conteúdo de
        cada unidade está em desenvolvimento e vai sendo publicado aqui ao longo do curso.
      </p>
    </main>
  );
}
