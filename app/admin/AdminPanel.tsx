'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { RoleBadge } from '@/components/RoleBadge';
import Avatar from '@/components/Avatar';
import { profileAvatarUrl } from '@/lib/github';
import { ROLE_LABELS, STATUS_LABELS, type UserRole } from '@/lib/roles';
import { getAdminStats, getUsers, updateUserAccess, getReports, resolveReport } from '@/app/actions/adminActions';

type Tab = 'resumo' | 'pendentes' | 'membros' | 'denuncias';

export default function AdminPanel() {
  const [tab, setTab] = useState<Tab>('resumo');
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [s, u, r] = await Promise.all([getAdminStats(), getUsers(search), getReports()]);
    setStats(s); setUsers(u); setReports(r);
  }, [search]);
  useEffect(() => { load().catch(() => {}); }, [load]);

  const act = async (id: string, fn: () => Promise<any>, ok: string) => {
    setBusy(id);
    try { await fn(); setMsg(ok); await load(); }
    catch (e: any) { setMsg(e.message || 'Erro.'); }
    setBusy(null); setTimeout(() => setMsg(''), 3500);
  };

  const pending = users.filter((u) => u.status === 'pendente');
  const members = users.filter((u) => u.status !== 'pendente');
  const openReports = reports.filter((r) => r.status === 'aberta');

  const userCard = (u: any, showApprove: boolean) => (
    <UserCard key={u.id} u={u} showApprove={showApprove} busy={busy === u.id} act={act} />
  );

  const statCards = stats ? [
    { label: 'Aguardando aprovação', val: stats.pending, icon: 'hourglass_top', tab: 'pendentes' as Tab },
    { label: 'Alunos aprovados', val: stats.totalStudents, icon: 'school', tab: 'membros' as Tab },
    { label: 'Ex-alunos', val: stats.totalAlumni, icon: 'workspace_premium', tab: 'membros' as Tab },
    { label: 'Professores', val: stats.totalProfessors, icon: 'admin_panel_settings', tab: 'membros' as Tab },
    { label: 'Denúncias abertas', val: stats.openReports, icon: 'flag', tab: 'denuncias' as Tab },
    { label: 'Materiais', val: stats.totalMaterials, icon: 'menu_book', tab: 'resumo' as Tab },
    { label: 'Tópicos / respostas', val: `${stats.totalTopics} / ${stats.totalReplies}`, icon: 'forum', tab: 'resumo' as Tab },
    { label: 'Posts / comentários', val: `${stats.totalPosts} / ${stats.totalComments}`, icon: 'photo_camera', tab: 'resumo' as Tab },
  ] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-white flex items-center gap-3 font-display">
        <Icon name="admin_panel_settings" className="text-amber-500 text-4xl" /> Painel do professor
      </h1>
      <p className="text-slate-400 mt-2 mb-8">Aprove cadastros, defina papel e turma, revise denúncias. Material e cronograma você cadastra nas páginas deles.</p>
      {msg && <div role="status" className="mb-6 px-4 py-3 rounded-xl bg-brand-600/15 border border-brand-500/30 text-brand-300 text-sm font-medium">{msg}</div>}

      <div className="flex gap-2 flex-wrap mb-8" role="tablist" aria-label="Seções do painel">
        {([
          { key: 'resumo', label: 'Resumo' },
          { key: 'pendentes', label: `Pendentes${pending.length ? ` (${pending.length})` : ''}` },
          { key: 'membros', label: 'Membros' },
          { key: 'denuncias', label: `Denúncias${openReports.length ? ` (${openReports.length})` : ''}` },
        ] as { key: Tab; label: string }[]).map((t) => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
            className={`min-h-[44px] px-5 rounded-xl font-bold text-sm ${tab === t.key ? 'bg-brand-600 text-white' : 'bg-surface-card border border-surface-border text-slate-300'}`}>
            {t.label}
          </button>
        ))}
        <Link href="/resources/create" className="min-h-[44px] inline-flex items-center px-5 rounded-xl font-bold text-sm bg-surface-card border border-surface-border text-slate-300">
          + Material
        </Link>
        <Link href="/cronograma" className="min-h-[44px] inline-flex items-center px-5 rounded-xl font-bold text-sm bg-surface-card border border-surface-border text-slate-300">
          + Cronograma
        </Link>
      </div>

      {tab === 'resumo' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <button key={s.label} onClick={() => setTab(s.tab)} className="text-left bg-surface-card border border-surface-border rounded-3xl p-5 hover:border-brand-500/40">
              <Icon name={s.icon} className="text-brand-500 text-3xl mb-3" />
              <div className="text-3xl font-extrabold text-white font-display">{s.val}</div>
              <div className="text-slate-500 text-sm mt-1">{s.label}</div>
            </button>
          ))}
          {stats?.turmas?.length > 0 && (
            <div className="col-span-2 lg:col-span-4 bg-surface-card border border-surface-border rounded-3xl p-5">
              <h2 className="text-white font-bold mb-3">Alunos por turma</h2>
              <div className="flex flex-wrap gap-2">
                {stats.turmas.map((t: any) => (
                  <span key={t.turma} className="px-3 py-1 rounded-full bg-surface-dark border border-surface-border text-slate-300 text-sm font-bold">
                    {t.turma}: {t.count}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {(tab === 'pendentes' || tab === 'membros') && (
        <div className="space-y-4">
          <div>
            <label htmlFor="busca" className="sr-only">Buscar por nome</label>
            <input id="busca" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nome…"
              className="w-full max-w-md h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-xl px-4" />
          </div>
          {(tab === 'pendentes' ? pending : members).length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-10 text-center text-slate-400">
              {tab === 'pendentes' ? 'Nenhum cadastro aguardando. 🎉' : 'Nenhum membro encontrado.'}
            </div>
          ) : (tab === 'pendentes' ? pending : members).map((u) => userCard(u, tab === 'pendentes'))}
        </div>
      )}

      {tab === 'denuncias' && (
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="border border-dashed border-surface-border rounded-3xl p-10 text-center text-slate-400">Nenhuma denúncia.</div>
          ) : reports.map((r) => (
            <div key={r.id} className="bg-surface-card border border-surface-border rounded-3xl p-5 flex flex-wrap gap-4 items-start justify-between">
              <div>
                <div className="text-white font-bold">
                  {r.target_type === 'post' ? 'Post da Rede Dev' : r.target_type === 'comment' ? 'Comentário' : r.target_type === 'topic' ? 'Tópico do fórum' : 'Resposta do fórum'}
                  <span className={`ml-2 text-[10px] font-bold uppercase ${r.status === 'aberta' ? 'text-red-400' : 'text-emerald-400'}`}>{r.status}</span>
                </div>
                <p className="text-slate-400 text-sm mt-1">{r.reason}</p>
                <p className="text-slate-500 text-xs mt-1">Denunciado por {r.reporter_name} • {new Date(r.created_at).toLocaleString('pt-BR')}</p>
              </div>
              {r.status === 'aberta' && (
                <button disabled={busy === r.id}
                  className="min-h-[44px] px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm"
                  onClick={() => act(r.id, () => resolveReport(r.id), 'Denúncia resolvida.')}>
                  Marcar resolvida
                </button>
              )}
            </div>
          ))}
          <p className="text-slate-500 text-sm">Para apagar o conteúdo denunciado, abra o post/tópico e use a moderação na própria página.</p>
        </div>
      )}
    </div>
  );
}

/** Card de usuário: mostra o tipo que a pessoa escolheu no cadastro e o
 *  seletor do tipo final. Na aprovação, tipo final + status vão juntos;
 *  em membro já aprovado, trocar o seletor troca o tipo na hora.
 *  Só professor chega aqui (requireProfessor + RLS + trigger no banco). */
function UserCard({ u, showApprove, busy, act }: {
  u: any;
  showApprove: boolean;
  busy: boolean;
  act: (id: string, fn: () => Promise<any>, ok: string) => Promise<void>;
}) {
  const escolhido: UserRole = u.tipo_pretendido || u.role;
  const [tipoFinal, setTipoFinal] = useState<UserRole>(u.role);
  const corrigido = tipoFinal !== escolhido;

  const trocarTipoMembro = (novo: UserRole) => {
    if (novo === u.role) { setTipoFinal(novo); return; }
    if (novo === 'professor' && !confirm(`Tornar ${u.nome} professor(a)? Professor aprova cadastros, cadastra material e modera tudo.`)) return;
    setTipoFinal(novo);
    act(u.id, () => updateUserAccess(u.id, { role: novo }), `${u.nome} agora é ${ROLE_LABELS[novo].toLowerCase()}.`);
  };

  return (
    <div className="bg-surface-card border border-surface-border rounded-3xl p-5">
      <div className="flex flex-wrap items-start gap-4 justify-between">
        <div className="min-w-0 flex gap-3">
          <Avatar src={profileAvatarUrl(u)} name={u.nome || 'Membro'} className="size-11 text-base" />
          <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-bold">{u.nome || '(sem nome)'}</span>
            <RoleBadge role={u.role} turma={u.turma} />
            <span className="text-[10px] font-bold uppercase text-slate-500">{STATUS_LABELS[u.status as keyof typeof STATUS_LABELS]}</span>
          </div>
          <div className="text-slate-500 text-sm mt-1 break-all">{u.email}</div>
          <div className="text-slate-500 text-xs mt-1">
            {u.turma ? `Turma ${u.turma}` : 'Sem turma'}
            {u.semestre_atual ? ` • ${u.semestre_atual}º semestre` : ''}
            {u.ano_formatura ? ` • Formatura ${u.ano_formatura}` : ''}
          </div>
          <div className="mt-2 text-sm">
            <span className="text-slate-500">Escolheu no cadastro: </span>
            <span className={escolhido === 'professor' ? 'text-red-400 font-bold' : 'text-slate-300 font-bold'}>
              {ROLE_LABELS[escolhido]}
            </span>
            {showApprove && corrigido && (
              <span className="text-accent-green font-bold"> → entra como {ROLE_LABELS[tipoFinal]}</span>
            )}
          </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-end">
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1" htmlFor={`role-${u.id}`}>
              {showApprove ? 'Tipo final ao aprovar' : 'Tipo do membro'}
            </label>
            <select id={`role-${u.id}`} value={tipoFinal} disabled={busy}
              className="h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-2 text-sm"
              onChange={(e) => {
                const novo = e.target.value as UserRole;
                if (showApprove) setTipoFinal(novo);
                else trocarTipoMembro(novo);
              }}>
              <option value="aluno">Aluno</option>
              <option value="ex_aluno">Ex-aluno</option>
              <option value="professor">Professor</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1" htmlFor={`turma-${u.id}`}>Turma</label>
            <input id={`turma-${u.id}`} defaultValue={u.turma || ''} placeholder="Turma"
              className="h-11 w-24 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-2 text-sm"
              onBlur={(e) => { if (e.target.value !== (u.turma || '')) act(u.id, () => updateUserAccess(u.id, { turma: e.target.value.trim() || null }), 'Turma atualizada.'); }} />
          </div>
          {showApprove && (
            <button disabled={busy}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm"
              onClick={() => {
                if (tipoFinal === 'professor' && !confirm(`Aprovar ${u.nome} como professor(a)? Professor aprova cadastros, cadastra material e modera tudo.`)) return;
                act(u.id, () => updateUserAccess(u.id, { role: tipoFinal, status: 'aprovado' }),
                  `${u.nome} aprovado(a) como ${ROLE_LABELS[tipoFinal].toLowerCase()}.`);
              }}>
              Aprovar como {ROLE_LABELS[tipoFinal].toLowerCase()}
            </button>
          )}
          {u.status === 'aprovado' && (
            <button disabled={busy}
              className="min-h-[44px] px-4 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 font-bold text-sm"
              onClick={() => { if (confirm(`Bloquear ${u.nome}?`)) act(u.id, () => updateUserAccess(u.id, { status: 'bloqueado' }), 'Conta bloqueada.'); }}>
              Bloquear
            </button>
          )}
          {u.status === 'bloqueado' && (
            <button disabled={busy}
              className="min-h-[44px] px-4 rounded-xl bg-brand-600/20 text-brand-400 border border-brand-500/30 font-bold text-sm"
              onClick={() => act(u.id, () => updateUserAccess(u.id, { status: 'aprovado' }), 'Conta reativada.')}>
              Reativar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
