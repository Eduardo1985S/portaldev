"use client";

import React, { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from '../../../components/Icon';
import { CURRICULUM_DATA, WEEKS_PER_TERM } from '../../../constants';
import { getDbResources } from '@/app/actions/resourceActions';
import { tituloUnidade, unidadesDaDisciplina } from '@/lib/planoCurso';

export default function SubjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [materials, setMaterials] = useState<any[]>([]);
  useEffect(() => { getDbResources().then((all) => setMaterials(all.filter((m: any) => m.category === id))).catch(() => {}); }, [id]);
  
  // Busca a matéria em todos os módulos
  let subject: any = null;
  CURRICULUM_DATA.forEach(module => {
    const found = module.subjects.find(s => s.id === id);
    if (found) subject = found;
  });

  const unidades = unidadesDaDisciplina(id);
  const horasOficiais = unidades.reduce((acc, u) => acc + u.horas, 0);

  if (!subject) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Icon name="search_off" className="text-6xl text-slate-600" />
        <h2 className="text-2xl font-bold text-white">Matéria não encontrada</h2>
        <Link href="/curriculum" className="text-brand-500 font-bold hover:underline">Voltar para Grade</Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link href="/curriculum" className="hover:text-brand-500">Plano de curso</Link>
        <Icon name="chevron_right" className="text-sm" />
        <span className="text-white">{subject.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <header className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight">
              {subject.name}
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
              {subject.description || 'Uma disciplina fundamental focada em capacitar o aluno com as habilidades técnicas mais requisitadas pelo mercado de trabalho.'}
            </p>
          </header>

          {unidades.length > 0 && (
            <section className="bg-surface-card border border-surface-border rounded-3xl p-8 space-y-4">
              <h3 className="text-white text-xl font-bold font-display flex items-center gap-2">
                <Icon name="school" className="text-brand-500" />
                No plano de curso oficial
              </h3>
              {unidades.map((u) => (
                <Link
                  key={u.slug}
                  href={`/curriculum/${u.slug}`}
                  className="flex items-center justify-between gap-4 p-4 bg-surface-dark rounded-2xl border border-surface-border group hover:border-brand-500/40 transition-all"
                >
                  <span>
                    <span className="block text-white font-bold group-hover:text-brand-400 transition-colors">{tituloUnidade(u)}</span>
                    <span className="block text-slate-500 text-sm">
                      {u.semestre}º semestre · {u.tecnicas.length} capacidades técnicas ·{' '}
                      {u.semanas.length > 0 ? 'previsão de 20 semanas' : 'semanas em construção'}
                    </span>
                  </span>
                  <span className="shrink-0 text-lg font-black text-accent-green">{u.horas}h</span>
                </Link>
              ))}
            </section>
          )}

          <section className="bg-surface-card border border-surface-border rounded-3xl p-8 space-y-6">
            <h3 className="text-white text-xl font-bold font-display flex items-center gap-2">
              <Icon name="list_alt" className="text-brand-500" />
              Ementa e Conteúdo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(subject.syllabus || ['Introdução ao Tema', 'Fundamentos Teóricos', 'Laboratório Prático', 'Avaliação de Competência']).map((item: string, idx: number) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-surface-dark rounded-2xl border border-surface-border group hover:border-brand-500/30 transition-all">
                  <div className="size-8 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-white text-xl font-bold font-display flex items-center gap-2">
              <Icon name="auto_awesome" className="text-brand-500" />
              Material da disciplina
            </h3>
            {materials.length === 0 ? (
              <div className="bg-surface-card border border-dashed border-surface-border rounded-2xl p-8 text-center text-slate-400">
                <p className="text-white font-bold mb-1">Conteúdo em desenvolvimento</p>
                Slides e apostila desta unidade em breve por aqui. Enquanto isso, peça o material
                ao professor em sala de aula.
              </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {materials.map(res => (
                 <Link href={`/resource/${res.id}`} key={res.id} className="bg-surface-card border border-surface-border rounded-2xl overflow-hidden group hover:border-brand-500/40 transition-all p-5">
                      <h4 className="text-white font-bold group-hover:text-brand-400 transition-colors">{res.title}</h4>
                      <p className="text-slate-400 text-sm mt-1 line-clamp-2">{res.description}</p>
                      <span className="text-[10px] text-slate-500 font-bold uppercase mt-2 block">{res.type}{res.duration ? ` • ${res.duration}` : ''}</span>
                 </Link>
               ))}
            </div>
            )}
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-surface-card border border-surface-border p-6 rounded-3xl space-y-8 sticky top-24 shadow-2xl">
            <div className="space-y-4">
               <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Informações Gerais</h4>
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Icon name="schedule" className="text-brand-500" />
                      <span>Carga Horária</span>
                    </div>
                    <span className="text-white font-black">{horasOficiais > 0 ? horasOficiais : subject.hours.total}h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Icon name="date_range" className="text-brand-500" />
                      <span>Semanas Previstas</span>
                    </div>
                    <span className="text-white font-black">{WEEKS_PER_TERM}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Icon name="avg_pace" className="text-brand-500" />
                      <span>Horas/Semana</span>
                    </div>
                    <span className="text-white font-black">{Math.round(((horasOficiais > 0 ? horasOficiais : subject.hours.total) / WEEKS_PER_TERM) * 10) / 10}h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Icon name="school" className="text-brand-500" />
                      <span>Metodologia</span>
                    </div>
                    <span className="text-white font-black">Prática</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Icon name="verified" className="text-brand-500" />
                      <span>Certificação</span>
                    </div>
                    <span className="text-white font-black">Inclusa</span>
                  </div>
               </div>
            </div>

            <Link href="/forum" className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-brand-600/20 flex items-center justify-center gap-2 min-h-[44px]">
              <Icon name="forum" />
              Tirar dúvida no fórum
            </Link>

            <div className="p-4 bg-brand-500/5 border border-brand-500/10 rounded-2xl text-center">
               <p className="text-xs text-slate-400 leading-relaxed italic">
                 "Esta matéria é pré-requisito para o desenvolvimento do seu Projeto de Software Final."
               </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
