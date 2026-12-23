"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireProfessor } from '@/lib/auth';
import { attachAuthors } from '@/lib/authors';
import type { UserRole, UserStatus } from '@/lib/roles';

async function count(supabase: any, table: string, filter?: (q: any) => any) {
  let q = supabase.from(table).select('id', { count: 'exact', head: true });
  if (filter) q = filter(q);
  const { count: c } = await q;
  return c || 0;
}

export async function getAdminStats() {
  await requireProfessor();
  const supabase = await createClient();
  const [totalUsers, totalStudents, totalAlumni, totalProfessors, pending, totalTopics, totalReplies, totalPosts, totalComments, openReports, totalMaterials] =
    await Promise.all([
      count(supabase, 'profiles'),
      count(supabase, 'profiles', (q) => q.eq('role', 'aluno').eq('status', 'aprovado')),
      count(supabase, 'profiles', (q) => q.eq('role', 'ex_aluno').eq('status', 'aprovado')),
      count(supabase, 'profiles', (q) => q.eq('role', 'professor')),
      count(supabase, 'profiles', (q) => q.eq('status', 'pendente')),
      count(supabase, 'forum_topics'), count(supabase, 'forum_replies'),
      count(supabase, 'devlife_posts'), count(supabase, 'devlife_comments'),
      count(supabase, 'reports', (q) => q.eq('status', 'aberta')),
      count(supabase, 'materials'),
    ]);
  const { data: turmasRaw } = await supabase!.from('profiles')
    .select('turma').eq('role', 'aluno').eq('status', 'aprovado').not('turma', 'is', null);
  const turmaMap = new Map<string, number>();
  (turmasRaw || []).forEach((r: any) => turmaMap.set(r.turma, (turmaMap.get(r.turma) || 0) + 1));
  return {
    totalUsers, totalStudents, totalAlumni, totalProfessors, pending,
    pendingPasswords: pending, totalTopics, totalReplies, totalPosts, totalComments,
    openReports, totalMaterials,
    turmas: [...turmaMap.entries()].map(([turma, c]) => ({ turma, count: c })).sort((a, b) => a.turma.localeCompare(b.turma)),
  };
}

export async function getUsers(search?: string, roleFilter?: string, turmaFilter?: string) {
  await requireProfessor();
  const supabase = await createClient();
  let q = supabase!.from('profiles').select('*').order('status').order('nome').limit(300);
  if (roleFilter && roleFilter !== 'all') q = q.eq('role', roleFilter);
  if (turmaFilter && turmaFilter !== 'all') q = q.eq('turma', turmaFilter);
  if (search?.trim()) q = q.ilike('nome', `%${search.trim()}%`);
  const { data } = await q;
  return (data || []).map((u: any) => ({ ...u, name: u.nome }));
}

export async function updateUserAccess(userId: string, patch: {
  role?: UserRole; status?: UserStatus; turma?: string | null;
  semestre_atual?: number | null; ano_formatura?: number | null;
}) {
  const professor = await requireProfessor();
  // Tipo final é decisão do professor, nunca da pessoa: valores fechados,
  // e ninguém altera o próprio papel/status (o trigger no banco também barra).
  if (patch.role && !['professor', 'aluno', 'ex_aluno'].includes(patch.role)) {
    throw new Error('Tipo inválido.');
  }
  if (patch.status && !['pendente', 'aprovado', 'bloqueado'].includes(patch.status)) {
    throw new Error('Status inválido.');
  }
  if (userId === professor.id && (patch.role || patch.status)) {
    throw new Error('Você não pode alterar o próprio tipo ou status.');
  }
  const supabase = await createClient();
  const { error } = await supabase!.from('profiles').update(patch).eq('id', userId);
  if (error) throw new Error('Não foi possível atualizar o acesso.');
  revalidatePath('/admin');
  revalidatePath('/profile');
  return { success: true };
}

/** Solicitações de cadastro pendentes, para a lista no perfil do professor. */
export async function getPendingRequests() {
  await requireProfessor();
  const supabase = await createClient();
  const { data, error } = await supabase!.from('profiles')
    .select('id, nome, email, role, tipo_pretendido, turma, semestre_atual, ano_formatura, github, avatar_url, created_at')
    .eq('status', 'pendente')
    .order('created_at', { ascending: true })
    .limit(300);
  if (error) throw new Error('Não foi possível carregar as solicitações.');
  return data || [];
}

/** Aprovação em massa: cada item com seu tipo final. Valida tudo antes de
 *  gravar; ninguém aprova a si mesmo; só perfis ainda pendentes entram. */
export async function approvePendingUsers(items: { userId: string; role: UserRole }[]) {
  const professor = await requireProfessor();
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Selecione ao menos uma solicitação.');
  }
  if (items.length > 300) throw new Error('Muitas solicitações de uma vez.');
  const seen = new Set<string>();
  for (const item of items) {
    if (!item?.userId || seen.has(item.userId)) throw new Error('Solicitação inválida.');
    seen.add(item.userId);
    if (!['professor', 'aluno', 'ex_aluno'].includes(item.role)) {
      throw new Error('Tipo inválido.');
    }
    if (item.userId === professor.id) {
      throw new Error('Você não pode aprovar o próprio cadastro.');
    }
  }
  const supabase = await createClient();
  let approved = 0;
  for (const item of items) {
    const { data, error } = await supabase!.from('profiles')
      .update({ role: item.role, status: 'aprovado' })
      .eq('id', item.userId)
      .eq('status', 'pendente')
      .select('id');
    if (error) throw new Error('Não foi possível aprovar todas as solicitações.');
    approved += data?.length || 0;
  }
  revalidatePath('/admin');
  revalidatePath('/profile');
  return { success: true, approved };
}

export async function updateUserRole(userId: string, newRole: string) {
  return updateUserAccess(userId, { role: newRole as UserRole });
}

export async function getReports() {
  await requireProfessor();
  const supabase = await createClient();
  const { data } = await supabase!.from('reports').select('*')
    .order('status').order('created_at', { ascending: false }).limit(100);
  const rows = await attachAuthors(supabase, data || [], 'reporter_id');
  return rows.map((r: any) => ({ ...r, reporter_name: r.author?.nome || 'Membro' }));
}

export async function resolveReport(reportId: string) {
  const profile = await requireProfessor();
  const supabase = await createClient();
  const { error } = await supabase!.from('reports')
    .update({ status: 'resolvida', resolved_by: profile.id }).eq('id', reportId);
  if (error) throw new Error('Não foi possível resolver a denúncia.');
  revalidatePath('/admin');
  return { success: true };
}

export async function getTurmasList() {
  await requireProfessor();
  const supabase = await createClient();
  const { data } = await supabase!.from('profiles').select('turma').not('turma', 'is', null);
  return [...new Set((data || []).map((r: any) => r.turma))].sort();
}
