import React from 'react';
import Link from 'next/link';
import { Icon } from '../../components/Icon';
import { RoleBadge } from '../../components/RoleBadge';
import { requireApproved } from '@/lib/auth';
import { getProfile } from '@/app/actions/profileActions';
import { getDbResources } from '@/app/actions/resourceActions';
import { getSchedule } from '@/app/actions/scheduleActions';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const profile = await requireApproved();
  const [me, materials, schedule] = await Promise.all([getProfile(), getDbResources(), getSchedule()]);
  const upcoming = schedule.filter((s: any) => new Date(s.data_inicio) >= new Date(new Date().toDateString())).slice(0, 4);
  const stats = [
    { label: 'Soluções aceitas no fórum', val: me?.solutions ?? 0, icon: 'task_alt', color: 'text-emerald-500' },
    { label: 'Materiais publicados', val: materials.length, icon: 'menu_book', color: 'text-brand-500' },
    { label: 'Datas no cronograma', val: schedule.length, icon: 'calendar_month', color: 'text-accent-blue' },
  ];
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <section className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between mb-10">
        <div className="flex gap-5 items-center">
          <div className="size-20 rounded-3xl bg-brand-600 flex items-center justify-center text-white text-3xl font-black overflow-hidden shrink-0">
            {me?.avatar ? <img src={me.avatar} alt="" className="w-full h-full object-cover" /> : profile.nome.charAt(0)}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white font-display">{profile.nome}</h1>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <RoleBadge role={profile.role} turma={profile.turma} />
              {profile.semestre_atual && <span className="text-slate-400 text-sm">{profile.semestre_atual}º semestre</span>}
              {profile.ano_formatura && <span className="text-slate-400 text-sm">Formatura {profile.ano_formatura}</span>}
            </div>
            {profile.bio && <p className="text-slate-400 mt-2 max-w-xl">{profile.bio}</p>}
          </div>
        </div>
        <Link href="/profile" className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-surface-card text-white text-sm font-bold rounded-xl border border-surface-border hover:bg-surface-hover">
          Editar perfil
        </Link>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl p-6 bg-surface-card border border-surface-border">
            <Icon name={s.icon} className={`${s.color} text-3xl mb-3`} />
            <p className="text-4xl font-extrabold text-white font-display">{s.val}</p>
            <p className="text-slate-500 text-sm font-medium mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white font-display">Material recente</h2>
            <Link href="/resources" className="text-brand-400 text-sm font-bold hover:underline">Ver tudo</Link>
          </div>
          {materials.length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
              Nenhum material publicado ainda.
            </div>
          ) : materials.slice(0, 4).map((m: any) => (
            <Link key={m.id} href={`/resource/${m.id}`} className="block bg-surface-card border border-surface-border p-4 rounded-2xl mb-3 hover:border-brand-500/40">
              <div className="text-white font-bold">{m.title}</div>
              <div className="text-slate-500 text-xs mt-1">{m.type}{m.duration ? ` • ${m.duration}` : ''}</div>
            </Link>
          ))}
        </section>
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white font-display">Próximas datas</h2>
            <Link href="/cronograma" className="text-brand-400 text-sm font-bold hover:underline">Cronograma</Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
              Nenhuma data prevista cadastrada.
            </div>
          ) : upcoming.map((s: any) => (
            <div key={s.id} className="bg-surface-card border border-surface-border p-4 rounded-2xl mb-3">
              <div className="text-white font-bold">{s.titulo}</div>
              <div className="text-slate-500 text-xs mt-1">
                {new Date(s.data_inicio + 'T12:00:00').toLocaleDateString('pt-BR')} • {s.tipo}{s.turma ? ` • ${s.turma}` : ''}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
