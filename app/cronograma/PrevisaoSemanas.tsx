"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { tituloUnidade, unidadesDoSemestre } from '@/lib/planoCurso';

const SEMESTRES = [1, 2, 3, 4] as const;

/** Previsão base das 20 semanas por semestre/UC, vinda do plano de curso.
 *  As datas confirmadas continuam na lista editável do professor abaixo. */
export function PrevisaoSemanas() {
  const [semestre, setSemestre] = useState<1 | 2 | 3 | 4>(1);
  const [aberta, setAberta] = useState<string | null>(null);
  const unidades = unidadesDoSemestre(semestre);

  return (
    <section className="mb-14">
      <h2 className="text-white text-2xl font-black font-display flex items-center gap-2 mb-2">
        <Icon name="map" className="text-brand-500" />
        Previsão das 20 semanas
      </h2>
      <p className="text-slate-400 mb-6 max-w-3xl">
        O mapa previsto de cada unidade do plano de curso, semana a semana. É previsão: a ordem
        dos temas pode ajustar conforme o andamento da turma, e as datas confirmadas de aulas,
        entregas e provas ficam na lista logo abaixo.
      </p>

      <div className="grid grid-cols-4 gap-2 bg-surface-dark border border-surface-border p-1 rounded-2xl mb-6">
        {SEMESTRES.map((s) => (
          <button
            key={s}
            onClick={() => { setSemestre(s); setAberta(null); }}
            className={`py-3 px-2 rounded-xl font-bold text-sm transition-all min-h-[44px] ${semestre === s ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' : 'text-slate-500 hover:text-white hover:bg-surface-card'}`}
          >
            {s}º semestre
          </button>
        ))}
      </div>

      {semestre === 4 ? (
        <div className="border border-dashed border-surface-border rounded-3xl p-8 text-center">
          <Icon name="construction" className="text-4xl text-brand-500 mb-3" />
          <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
            Mapa do 4º semestre <strong className="text-white">em construção</strong>. As unidades
            já estão no <Link href="/curriculum" className="text-brand-400 font-bold hover:underline">plano de curso</Link> com
            horas e capacidades; a previsão semana a semana entra aqui antes de o semestre começar.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {unidades.map((u) => (
              <Link
                key={u.slug}
                href={`/curriculum/${u.slug}`}
                className="px-3 py-2 bg-surface-card border border-surface-border hover:border-brand-500/40 rounded-full text-slate-300 text-sm font-medium transition-all"
              >
                {tituloUnidade(u)} · {u.horas}h
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {unidades.map((u) => {
            const expandida = aberta === u.slug;
            return (
              <div key={u.slug} className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden">
                <button
                  onClick={() => setAberta(expandida ? null : u.slug)}
                  className="w-full flex items-center justify-between gap-4 p-5 min-h-[44px] text-left hover:bg-surface-hover transition-all"
                  aria-expanded={expandida}
                >
                  <span className="min-w-0">
                    <span className="block text-white font-bold font-display truncate">{tituloUnidade(u)}</span>
                    <span className="block text-slate-500 text-sm">{u.horas}h · 20 semanas previstas</span>
                  </span>
                  <Icon name={expandida ? 'expand_less' : 'expand_more'} className="text-brand-500 shrink-0" />
                </button>
                {expandida && (
                  <div className="px-5 pb-5">
                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {u.semanas.map((tema, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 bg-surface-dark rounded-xl border border-surface-border">
                          <span className="shrink-0 text-brand-400 font-black text-xs uppercase tracking-wide pt-0.5">
                            Sem. {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-slate-300 text-sm">{tema}</span>
                        </li>
                      ))}
                    </ol>
                    <Link href={`/curriculum/${u.slug}`} className="inline-flex items-center gap-2 mt-4 text-brand-400 font-bold hover:underline min-h-[44px]">
                      Ver capacidades e material da unidade
                      <Icon name="arrow_forward" className="text-sm" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
