'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Avatar from '@/components/Avatar';
import { profileAvatarUrl } from '@/lib/github';
import { ROLE_LABELS, type UserRole } from '@/lib/roles';
import {
  getPendingRequests,
  approvePendingUsers,
  updateUserAccess,
} from '@/app/actions/adminActions';

/** Lista de solicitações de cadastro no perfil do professor:
 *  aprovar um a um (com tipo final ajustável) ou em massa.
 *  Só professor aprovado vê (a página confere) e o servidor valida de novo. */
export default function PendingRequests() {
  const [requests, setRequests] = useState<any[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [finalRole, setFinalRole] = useState<Record<string, UserRole>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const rows = await getPendingRequests();
    setRequests(rows);
    setSelected(new Set());
    setFinalRole(Object.fromEntries(
      rows.map((u: any) => [u.id, (u.tipo_pretendido || u.role || 'aluno') as UserRole]),
    ));
  }, []);
  useEffect(() => { load().catch(() => setRequests([])); }, [load]);

  const act = async (key: string, fn: () => Promise<any>, ok: string) => {
    setBusy(key);
    try { await fn(); setMsg(ok); await load(); }
    catch (e: any) { setMsg(e.message || 'Erro.'); }
    setBusy(null);
    setTimeout(() => setMsg(''), 4000);
  };

  const approveOne = (u: any) => {
    const role = finalRole[u.id] || 'aluno';
    if (role === 'professor' &&
        !confirm(`Aprovar ${u.nome} como professor(a)? Professor aprova cadastros, cadastra material e modera tudo.`)) return;
    act(u.id, () => updateUserAccess(u.id, { role, status: 'aprovado' }),
      `${u.nome} aprovado(a) como ${ROLE_LABELS[role].toLowerCase()}.`);
  };

  const rejectOne = (u: any) => {
    if (!confirm(`Recusar o cadastro de ${u.nome}? A conta fica bloqueada.`)) return;
    act(u.id, () => updateUserAccess(u.id, { status: 'bloqueado' }),
      `Cadastro de ${u.nome} recusado.`);
  };

  const approveSelected = () => {
    const items = (requests || [])
      .filter((u) => selected.has(u.id))
      .map((u) => ({ userId: u.id, role: finalRole[u.id] || ('aluno' as UserRole) }));
    if (items.length === 0) return;
    const asProfessor = items.filter((i) => i.role === 'professor').length;
    const detail = asProfessor > 0
      ? `, sendo ${asProfessor} como professor(a) — professor aprova cadastros, cadastra material e modera tudo`
      : '';
    if (!confirm(`Aprovar ${items.length} solicitação(ões)${detail}?`)) return;
    act('bulk', () => approvePendingUsers(items),
      `${items.length} solicitação(ões) aprovada(s).`);
  };

  const toggle = (id: string) => setSelected((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const allSelected = !!requests && requests.length > 0 && selected.size === requests.length;

  return (
    <section aria-labelledby="solicitacoes-titulo" className="mt-10">
      <h2 id="solicitacoes-titulo" className="text-2xl font-extrabold text-white font-display">
        Solicitações de cadastro
        {requests && requests.length > 0 && (
          <span className="ml-2 align-middle text-sm font-bold px-2.5 py-1 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300">
            {requests.length}
          </span>
        )}
      </h2>
      <p className="text-slate-400 text-sm mt-1">
        Aprove um a um ou selecione várias e aprove em massa. O tipo final é sua decisão.
      </p>
      {msg && (
        <div role="status" className="mt-4 px-4 py-3 rounded-xl bg-brand-600/15 border border-brand-500/30 text-brand-300 text-sm font-medium">
          {msg}
        </div>
      )}

      {requests === null ? (
        <div className="mt-4 border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
          Carregando solicitações…
        </div>
      ) : requests.length === 0 ? (
        <div className="mt-4 border border-dashed border-surface-border rounded-3xl p-8 text-center text-slate-400">
          Nenhuma solicitação pendente.
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="min-h-[44px] inline-flex items-center gap-2 px-3 rounded-xl bg-surface-card border border-surface-border text-slate-200 text-sm font-bold cursor-pointer">
              <input
                type="checkbox"
                className="size-5 accent-[#8257E5]"
                checked={allSelected}
                onChange={(e) => setSelected(e.target.checked ? new Set(requests.map((u) => u.id)) : new Set())}
              />
              Selecionar todas
            </label>
            <button
              disabled={selected.size === 0 || busy !== null}
              onClick={approveSelected}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm disabled:opacity-40">
              Aprovar selecionadas{selected.size > 0 ? ` (${selected.size})` : ''}
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {requests.map((u) => {
              const escolhido: UserRole = u.tipo_pretendido || u.role || 'aluno';
              const role = finalRole[u.id] || escolhido;
              return (
                <div key={u.id} className="bg-surface-card border border-surface-border rounded-3xl p-5">
                  <div className="flex flex-wrap items-start gap-4 justify-between">
                    <div className="min-w-0 flex gap-3">
                      <label className="min-h-[44px] inline-flex items-center cursor-pointer" aria-label={`Selecionar ${u.nome}`}>
                        <input
                          type="checkbox"
                          className="size-5 accent-[#8257E5]"
                          checked={selected.has(u.id)}
                          onChange={() => toggle(u.id)}
                        />
                      </label>
                      <Avatar src={profileAvatarUrl(u)} name={u.nome || 'Membro'} className="size-11 text-base" />
                      <div className="min-w-0">
                        <div className="text-white font-bold">{u.nome || '(sem nome)'}</div>
                        <div className="text-slate-500 text-sm mt-0.5 break-all">{u.email}</div>
                        <div className="text-slate-500 text-xs mt-1">
                          {u.turma ? `Turma ${u.turma}` : 'Sem turma'}
                          {u.created_at ? ` • ${new Date(u.created_at).toLocaleDateString('pt-BR')}` : ''}
                        </div>
                        <div className="mt-2 text-sm">
                          <span className="text-slate-500">Escolheu no cadastro: </span>
                          <span className={escolhido === 'professor' ? 'text-red-400 font-bold' : 'text-slate-300 font-bold'}>
                            {ROLE_LABELS[escolhido]}
                          </span>
                          {role !== escolhido && (
                            <span className="text-accent-green font-bold"> → entra como {ROLE_LABELS[role]}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 items-end">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1" htmlFor={`final-${u.id}`}>
                          Tipo final ao aprovar
                        </label>
                        <select
                          id={`final-${u.id}`}
                          value={role}
                          disabled={busy !== null}
                          className="h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-2 text-sm"
                          onChange={(e) => setFinalRole((prev) => ({ ...prev, [u.id]: e.target.value as UserRole }))}>
                          <option value="aluno">Aluno</option>
                          <option value="ex_aluno">Ex-aluno</option>
                          <option value="professor">Professor</option>
                        </select>
                      </div>
                      <button
                        disabled={busy !== null}
                        onClick={() => approveOne(u)}
                        className="min-h-[44px] px-4 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm disabled:opacity-40">
                        Aprovar como {ROLE_LABELS[role].toLowerCase()}
                      </button>
                      <button
                        disabled={busy !== null}
                        onClick={() => rejectOne(u)}
                        className="min-h-[44px] px-4 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 font-bold text-sm disabled:opacity-40">
                        Recusar
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
