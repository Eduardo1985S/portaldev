import React from 'react';
import Link from 'next/link';
import { Icon } from '../components/Icon';
import { RoleBadge } from '../components/RoleBadge';
import { getLatestTopics } from '@/app/actions/forumActions';
import { getDevlifePosts } from '@/app/actions/devlifeActions';
import { getSchedule } from '@/app/actions/scheduleActions';
import { requireApproved } from '@/lib/auth';
import { formatRelativeTime, formatName } from '@/lib/formatters';

export const dynamic = 'force-dynamic';

const QUICK = [
  { href: '/devlife', icon: 'photo_camera', label: 'Rede Dev', desc: 'Posts da turma e dos ex-alunos' },
  { href: '/forum', icon: 'forum', label: 'Fórum', desc: 'Dúvidas com resposta marcada' },
  { href: '/resources', icon: 'menu_book', label: 'Material', desc: 'Apostilas, slides e vídeos' },
  { href: '/curriculum', icon: 'school', label: 'Plano de curso', desc: '17 unidades, capacidades e 1.200h' },
  { href: '/cronograma', icon: 'calendar_month', label: 'Cronograma', desc: 'Previsão das 20 semanas e datas' },
];

export default async function HomePage() {
  const profile = await requireApproved();
  const [latestTopics, devlifePosts, schedule] = await Promise.all([
    getLatestTopics(4), getDevlifePosts(), getSchedule(),
  ]);
  const upcoming = schedule.filter((s: any) => new Date(s.data_inicio) >= new Date(new Date().toDateString())).slice(0, 3);
  const firstName = profile.nome.split(' ')[0];

  return (
    <div className="hero-grid">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest">
            <Icon name="bolt" className="text-sm" fill /> Comunidade do curso
          </span>
          <RoleBadge role={profile.role} turma={profile.turma} />
        </div>
        <h1 className="text-white text-4xl sm:text-6xl font-black leading-tight font-display tracking-tighter">
          Olá, {firstName}.<br />
          <span className="text-brand-500">Bora construir junto?</span>
        </h1>
        <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mt-4">
          Alunos, ex-alunos e professores no mesmo lugar: compartilhe seu projeto na Rede Dev,
          tire dúvidas no fórum, estude pelo material e acompanhe o cronograma.
        </p>
        <nav aria-label="Atalhos" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mt-10">
          {QUICK.map((q) => (
            <Link key={q.href} href={q.href}
              className="bg-surface-card border border-surface-border rounded-3xl p-5 hover:border-brand-500/40 transition-all group focus:outline-none focus:ring-2 focus:ring-brand-500/60 min-h-[44px]">
              <Icon name={q.icon} className="text-3xl text-brand-500 mb-3" />
              <div className="text-white font-bold group-hover:text-brand-400">{q.label}</div>
              <div className="text-slate-500 text-sm mt-1">{q.desc}</div>
            </Link>
          ))}
        </nav>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid lg:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white text-2xl font-black font-display flex items-center gap-2">
              <Icon name="chat_bubble" className="text-brand-500" fill /> Últimas no fórum
            </h2>
            <Link href="/forum" className="text-brand-400 font-bold hover:underline text-sm">Ver tudo</Link>
          </div>
          {latestTopics.length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
              Nenhuma dúvida ainda. <Link href="/forum/create" className="text-brand-400 font-bold hover:underline">Abra a primeira</Link> — ex-aluno adora ajudar.
            </div>
          ) : latestTopics.map((topic: any) => (
            <Link href={`/forum/${topic.id}`} key={topic.id} className="block mb-3">
              <div className="bg-surface-card/60 border border-surface-border p-4 rounded-2xl flex items-center gap-4 hover:border-brand-500/30 transition-all">
                <div className="size-10 shrink-0 rounded-full bg-brand-600 flex items-center justify-center text-white text-sm font-bold">
                  {topic.author_name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-sm font-bold truncate flex items-center gap-1.5">
                    {topic.is_resolved && <Icon name="check_circle" className="text-emerald-500 text-[16px]" />}
                    {topic.title}
                  </h3>
                  <p className="text-slate-500 text-xs mt-1 flex items-center gap-2 flex-wrap">
                    {formatRelativeTime(topic.created_at)} • {topic.category}
                    <RoleBadge role={topic.author_role} turma={topic.author_turma} />
                  </p>
                </div>
                <span className="flex items-center gap-1 text-slate-400 text-xs font-bold">
                  <Icon name="comment" className="text-sm text-brand-500" /> {topic.replies}
                </span>
              </div>
            </Link>
          ))}
          {upcoming.length > 0 && (
            <div className="mt-8">
              <h2 className="text-white text-2xl font-black font-display flex items-center gap-2 mb-5">
                <Icon name="calendar_month" className="text-brand-500" /> Próximas datas
              </h2>
              {upcoming.map((s: any) => (
                <div key={s.id} className="bg-surface-card/60 border border-surface-border p-4 rounded-2xl mb-3 flex gap-4 items-center">
                  <div className="text-center shrink-0 w-14">
                    <div className="text-white font-black text-lg leading-none">{new Date(s.data_inicio + 'T12:00:00').getDate()}</div>
                    <div className="text-slate-500 text-[10px] font-bold uppercase">{new Date(s.data_inicio + 'T12:00:00').toLocaleDateString('pt-BR', { month: 'short' })}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-bold truncate">{s.titulo}</div>
                    <div className="text-slate-500 text-xs">{s.tipo}{s.turma ? ` • ${s.turma}` : ''}{s.subject_name ? ` • ${s.subject_name}` : ''}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white text-2xl font-black font-display flex items-center gap-2">
              <Icon name="auto_awesome" className="text-brand-500" /> Rede Dev
            </h2>
            <Link href="/devlife" className="text-brand-400 font-bold hover:underline text-sm">Entrar</Link>
          </div>
          {devlifePosts.length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
              Nenhum post ainda. <Link href="/devlife/create" className="text-brand-400 font-bold hover:underline">Mostre seu projeto ou setup</Link>.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {devlifePosts.slice(0, 4).map((post: any) => (
                <Link href={`/devlife/${post.id}`} key={post.id} className="block group">
                  <div className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden hover:border-brand-500/40 transition-all h-full flex flex-col">
                    {post.image_url ? (
                      <div className="relative aspect-square overflow-hidden bg-surface-dark">
                        <img src={post.image_url} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="" loading="lazy" />
                      </div>
                    ) : (
                      <div className="aspect-square bg-brand-600/10 flex items-center justify-center p-5">
                        <p className="text-slate-200 text-sm line-clamp-5">{post.caption}</p>
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-white font-bold">{formatName(post.author_name)}</span>
                        <RoleBadge role={post.author_role} turma={post.author_turma} />
                        <span className="text-[10px] text-slate-500 ml-auto">{formatRelativeTime(post.created_at)}</span>
                      </div>
                      {post.image_url && post.caption && <p className="text-slate-400 text-xs line-clamp-1 mt-2">{post.caption}</p>}
                      <p className="text-slate-500 text-xs mt-2 flex items-center gap-3">
                        <span className="flex items-center gap-1"><Icon name="favorite" className="text-sm text-brand-500" fill={post.is_liked_by_me} /> {post.likes_count}</span>
                        <span className="flex items-center gap-1"><Icon name="chat_bubble" className="text-sm" /> {post.comments_count}</span>
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
