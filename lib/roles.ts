/**
 * Papéis do PortalDev (comunidade fechada)
 * professor — aprova contas, cadastra material/cronograma, modera tudo
 * aluno     — turma/semestre atual: rede Dev, fórum, material, cronograma
 * ex_aluno  — acesso continuado, selo de ex-aluno, ajuda no fórum
 */
export type UserRole = 'professor' | 'aluno' | 'ex_aluno';
export type UserStatus = 'pendente' | 'aprovado' | 'bloqueado';

export const ROLE_LABELS: Record<UserRole, string> = {
  professor: 'Professor',
  aluno: 'Aluno',
  ex_aluno: 'Ex-aluno',
};
export const ROLE_COLORS: Record<UserRole, string> = {
  professor: 'text-red-400 bg-red-500/10 border-red-500/30',
  ex_aluno: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  aluno: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
};
export const STATUS_LABELS: Record<UserStatus, string> = {
  pendente: 'Aguardando aprovação',
  aprovado: 'Aprovado',
  bloqueado: 'Bloqueado',
};
export function isProfessor(role?: string | null) { return role === 'professor'; }
export function isApproved(status?: string | null) { return status === 'aprovado'; }
/** Compat: código antigo chamava professor de admin e ex-aluno de veterano. */
export function normalizeRole(role?: string | null): UserRole {
  if (role === 'professor' || role === 'admin') return 'professor';
  if (role === 'ex_aluno' || role === 'veteran') return 'ex_aluno';
  return 'aluno';
}
