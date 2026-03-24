'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Icon } from '@/components/Icon';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/roles';
import { getAdminStats, getUsers, updateUserRole, resetUserPassword, getTurmasList } from '@/app/actions/adminActions';

interface AdminStats {
  totalUsers: number;
  totalStudents: number;
  totalAdmins: number;
  totalVeterans: number;
  pendingPasswords: number;
  totalTopics: number;
  totalReplies: number;
  totalPosts: number;
  totalComments: number;
  turmas: { turma: string; count: number }[];
}

interface UserRow {
  id: number;
  matricula: string;
  name: string;
  turma: string;
  role: string;
  mustChangePassword: number;
}

type Tab = 'dashboard' | 'users';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [turmas, setTurmas] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [turmaFilter, setTurmaFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadStats();
    loadTurmas();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getAdminStats();
      setStats(data);
    } catch { /* ignore */ }
  };

  const loadTurmas = async () => {
    try {
      const data = await getTurmasList();
      setTurmas(data);
    } catch { /* ignore */ }
  };

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUsers(search, roleFilter, turmaFilter);
      setUsers(data);
    } catch { /* ignore */ }
    setLoading(false);
  }, [search, roleFilter, turmaFilter]);

  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    }
  }, [activeTab, loadUsers]);

  const handleRoleChange = async (userId: number, newRole: string) => {
    setActionLoading(userId);
    try {
      await updateUserRole(userId, newRole);
      setMessage({ type: 'success', text: 'Cargo atualizado com sucesso!' });
      loadUsers();
      loadStats();
    } catch (e: any) {
      setMessage({ type: 'error', text: e.message || 'Erro ao atualizar cargo' });
    }
    setActionLoading(null);
    setTimeout(() => setMessage(null), 3000);
  };

  const handleResetPassword = async (userId: number, userName: string) => {
    if (!confirm(`Resetar a senha de ${userName}? A nova senha será: Senai@2026`)) return;
    setActionLoading(userId);
    try {
      await resetUserPassword(userId);
      setMessage({ type: 'success', text: `Senha de ${userName} resetada!` });
      loadUsers();
    } catch (e: any) {
      setMessage({ type: 'error', text: e.message || 'Erro ao resetar senha' });
    }
    setActionLoading(null);
    setTimeout(() => setMessage(null), 3000);
  };

  const tabs = [
    { key: 'dashboard' as Tab, label: 'Dashboard', icon: 'dashboard' },
    { key: 'users' as Tab, label: 'Usuários', icon: 'group' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#282A36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <Icon name="admin_panel_settings" className="text-amber-500 text-4xl" />
            Painel Administrativo
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gerencie usuários, turmas e monitore a atividade do portal.</p>
        </div>

        {/* Toast Message */}
        {message && (
          <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-accent-green/20 text-accent-green border border-accent-green/30' : 'bg-accent-red/20 text-accent-red border border-accent-red/30'}`}>
            {message.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white dark:bg-surface-card rounded-xl p-1 border border-slate-200 dark:border-surface-border w-fit">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-surface-border'
              }`}
            >
              <Icon name={tab.icon} className="text-lg" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <DashboardTab stats={stats} />
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <UsersTab
            users={users}
            turmas={turmas}
            search={search}
            setSearch={setSearch}
            roleFilter={roleFilter}
            setRoleFilter={setRoleFilter}
            turmaFilter={turmaFilter}
            setTurmaFilter={setTurmaFilter}
            loading={loading}
            actionLoading={actionLoading}
            onRoleChange={handleRoleChange}
            onResetPassword={handleResetPassword}
          />
        )}
      </div>
    </div>
  );
}

/* ============== DASHBOARD TAB ============== */
function DashboardTab({ stats }: { stats: AdminStats | null }) {
  if (!stats) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin h-8 w-8 border-4 border-brand-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total de Usuários', value: stats.totalUsers, icon: 'people', color: 'text-accent-blue', bg: 'bg-accent-blue/10' },
    { label: 'Alunos', value: stats.totalStudents, icon: 'school', color: 'text-brand-500', bg: 'bg-brand-500/10' },
    { label: 'Professores', value: stats.totalAdmins, icon: 'admin_panel_settings', color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Veteranos', value: stats.totalVeterans, icon: 'military_tech', color: 'text-accent-orange', bg: 'bg-accent-orange/10' },
    { label: 'Senha Pendente', value: stats.pendingPasswords, icon: 'lock_reset', color: 'text-accent-red', bg: 'bg-accent-red/10' },
  ];

  const activityCards = [
    { label: 'Tópicos no Fórum', value: stats.totalTopics, icon: 'forum', color: 'text-accent-green' },
    { label: 'Respostas', value: stats.totalReplies, icon: 'reply_all', color: 'text-accent-blue' },
    { label: 'Posts DevLife', value: stats.totalPosts, icon: 'photo_camera', color: 'text-brand-500' },
    { label: 'Comentários', value: stats.totalComments, icon: 'comment', color: 'text-accent-yellow' },
  ];

  return (
    <div className="space-y-6">
      {/* User Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map(card => (
          <div key={card.label} className="bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border rounded-xl p-4">
            <div className={`${card.bg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
              <Icon name={card.icon} className={`${card.color} text-xl`} />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{card.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Activity Stats */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Icon name="trending_up" className="text-accent-green" />
          Atividade do Portal
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {activityCards.map(card => (
            <div key={card.label} className="bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border rounded-xl p-4 flex items-center gap-4">
              <Icon name={card.icon} className={`${card.color} text-3xl`} />
              <div>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">{card.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{card.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Turmas Breakdown */}
      {stats.turmas.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Icon name="class" className="text-brand-500" />
            Alunos por Turma
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {stats.turmas.map(t => (
              <div key={t.turma} className="bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border rounded-xl p-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.turma}</span>
                <span className="text-lg font-extrabold text-brand-500">{t.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============== USERS TAB ============== */
function UsersTab({
  users, turmas, search, setSearch, roleFilter, setRoleFilter,
  turmaFilter, setTurmaFilter, loading, actionLoading,
  onRoleChange, onResetPassword,
}: {
  users: UserRow[];
  turmas: string[];
  search: string;
  setSearch: (v: string) => void;
  roleFilter: string;
  setRoleFilter: (v: string) => void;
  turmaFilter: string;
  setTurmaFilter: (v: string) => void;
  loading: boolean;
  actionLoading: number | null;
  onRoleChange: (id: number, role: string) => void;
  onResetPassword: (id: number, name: string) => void;
}) {
  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome ou matrícula..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
          />
        </div>
        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          className="px-3 py-2.5 rounded-lg bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">Todos os cargos</option>
          <option value="student">Alunos</option>
          <option value="veteran">Veteranos</option>
          <option value="admin">Professores</option>
        </select>
        <select
          value={turmaFilter}
          onChange={e => setTurmaFilter(e.target.value)}
          className="px-3 py-2.5 rounded-lg bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">Todas as turmas</option>
          {turmas.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {users.length} resultado{users.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-surface-card border border-slate-200 dark:border-surface-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin h-8 w-8 border-4 border-brand-500 border-t-transparent rounded-full"></div>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            <Icon name="search_off" className="text-4xl mb-2 block" />
            <p>Nenhum usuário encontrado.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-surface-border bg-slate-50 dark:bg-[#1E1F29]">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Nome</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Matrícula</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Turma</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cargo</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Senha</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-surface-border">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-surface-border/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {user.name.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white truncate max-w-[200px]">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-mono text-xs">{user.matricula}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{user.turma}</td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        onChange={e => onRoleChange(user.id, e.target.value)}
                        disabled={actionLoading === user.id}
                        className={`text-xs font-bold px-2 py-1 rounded-full border cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500/50 bg-transparent ${ROLE_COLORS[user.role as keyof typeof ROLE_COLORS] || ROLE_COLORS.student}`}
                      >
                        <option value="student">Aluno</option>
                        <option value="veteran">Veterano</option>
                        <option value="admin">Professor</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      {user.mustChangePassword ? (
                        <span className="text-xs text-amber-500 font-medium flex items-center gap-1">
                          <Icon name="warning" className="text-sm" /> Pendente
                        </span>
                      ) : (
                        <span className="text-xs text-accent-green font-medium flex items-center gap-1">
                          <Icon name="check_circle" className="text-sm" /> Alterada
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => onResetPassword(user.id, user.name)}
                        disabled={actionLoading === user.id}
                        className="text-xs text-slate-500 dark:text-slate-400 hover:text-accent-red transition-colors disabled:opacity-50 flex items-center gap-1 ml-auto"
                        title="Resetar senha"
                      >
                        <Icon name="lock_reset" className="text-base" />
                        Resetar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
