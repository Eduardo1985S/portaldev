'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Avatar from '@/components/Avatar';
import { profileAvatarUrl } from '@/lib/github';
import { ROLE_LABELS, STATUS_LABELS, type UserRole, type UserStatus } from '@/lib/roles';
import { getUsers, updateUserAccess } from '@/app/actions/adminActions';

const ROLE_ORDER: Record<string, number> = { professor: 0, aluno: 1, ex_aluno: 2 };

/** Lista de cadastrados no perfil do professor: foto, nome, e-mail, tipo,
 *  status, turma e data; busca e filtros por tipo/status; trocar o tipo de
 *  membro aprovado ali mesmo. Ordem: professores, alunos, ex-alunos; dentro
 *  do tipo, por nome. Servidor valida professor e barra alterar a si mesmo. */
export default function RegisteredUsers({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<any[] | null>(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const rows = await getUsers();
    rows.sort((a: any, b: any) =>
      (ROLE_ORDER[a.role] ?? 9) - (ROLE_ORDER[b.role] ?? 9) ||
      String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR'));
    setUsers(rows);
  }, []);
  useEffect(() => { load().catch(() => setUsers([])); }, [load]);

  const changeRole = async (u: any, novo: UserRole) => {
    if (novo === u.role) return;
    if (novo === 'professor' &&
        !confirm(`Tornar ${u.nome} professor(a)? Professor aprova cadastros, cadastra material e modera tudo.`)) {
      await load();
      return;
    }
    setBusy(u.id);
    try {
      await updateUserAccess(u.id, { role: novo });
      setMsg(`${u.nome} agora é ${ROLE_LABELS[novo].toLowerCase()}.`);
      await load();
    } catch (e: any) {
      setMsg(e.message || 'Erro.');
      await load();
    }
    setBusy(null);
    setTimeout(() => setMsg(''), 4000);
  };

  const filtered = (users || []).filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (statusFilter !== 'all' && u.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (q && !`${u.nome || ''} ${u.email || ''} ${u.turma || ''}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const counts = (users || []).reduce((acc: Record<string, number>, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  const selectClass = 'h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-xl px-3 text-sm';

  return (
    <section aria-labelledby="cadastrados-titulo" className="mt-10">
      <h2 id="cadastrados-titulo" className="text-2xl font-extrabold text-white font-display">
        Cadastrados
        {users && (
          <span className="ml-2 align-middle text-sm font-bold px-2.5 py-1 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300">
            {users.length}
          </span>
        )}
      </h2>
      <p className="text-slate-400 text-sm mt-1">
        {users
          ? `${counts.professor || 0} professor(es) • ${counts.aluno || 0} aluno(s) • ${counts.ex_aluno || 0} ex-aluno(s). Professores primeiro, depois alunos e ex-alunos, por nome.`
          : 'Todos os usuários do portal, com o tipo de cada um.'}
      </p>
      {msg && (
        <div role="status" className="mt-4 px-4 py-3 rounded-xl bg-brand-600/15 border border-brand-500/30 text-brand-300 text-sm font-medium">
          {msg}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome, e-mail ou turma…"
          aria-label="Buscar cadastrado"
          className="h-11 flex-1 min-w-[200px] bg-surface-dark border border-surface-border text-slate-50 rounded-xl px-4 text-sm"
        />
        <select aria-label="Filtrar por tipo" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className={selectClass}>
          <option value="all">Todos os tipos</option>
          <option value="professor">Professor</option>
          <option value="aluno">Aluno</option>
          <option value="ex_aluno">Ex-aluno</option>
        </select>
        <select aria-label="Filtrar por status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass}>
          <option value="all">Todos os status</option>
          <option value="aprovado">Aprovado</option>
          <option value="pendente">Aguardando aprovação</option>
          <option value="bloqueado">Bloqueado</option>
        </select>
      </div>

      {users === null ? (
        <div className="mt-4 border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
          Carregando cadastrados…
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-4 border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
          Nenhum cadastrado encontrado.
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filtered.map((u) => (
            <div key={u.id} className="bg-surface-card border border-surface-border rounded-3xl p-4">
              <div className="flex flex-wrap items-center gap-3 justify-between">
                <div className="min-w-0 flex items-center gap-3">
                  <Avatar src={profileAvatarUrl(u)} name={u.nome || 'Membro'} className="size-11 text-base" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-bold">{u.nome || '(sem nome)'}</span>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                        u.role === 'professor'
                          ? 'text-red-400 bg-red-500/10 border-red-500/30'
                          : u.role === 'ex_aluno'
                            ? 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                            : 'text-blue-400 bg-blue-500/10 border-blue-500/30'
                      }`}>
                        {ROLE_LABELS[u.role as UserRole] || u.role}
                      </span>
                      <span className={`text-[10px] font-bold uppercase ${
                        u.status === 'aprovado' ? 'text-emerald-400' : u.status === 'bloqueado' ? 'text-red-400' : 'text-amber-400'
                      }`}>
                        {STATUS_LABELS[u.status as UserStatus] || u.status}
                      </span>
                    </div>
                    <div className="text-slate-500 text-sm mt-0.5 break-all">{u.email}</div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      {u.turma ? `Turma ${u.turma}` : 'Sem turma'}
                      {u.created_at ? ` • Cadastro em ${new Date(u.created_at).toLocaleDateString('pt-BR')}` : ''}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1" htmlFor={`tipo-${u.id}`}>
                    Tipo
                  </label>
                  <select
                    id={`tipo-${u.id}`}
                    value={u.role}
                    disabled={busy !== null || u.id === currentUserId || u.status !== 'aprovado'}
                    title={u.id === currentUserId ? 'Você não pode alterar o próprio tipo' : u.status !== 'aprovado' ? 'Aprove o cadastro para trocar o tipo' : undefined}
                    className="h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-2 text-sm disabled:opacity-40"
                    onChange={(e) => changeRole(u, e.target.value as UserRole)}>
                    <option value="aluno">Aluno</option>
                    <option value="ex_aluno">Ex-aluno</option>
                    <option value="professor">Professor</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
