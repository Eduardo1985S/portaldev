/**
 * Hierarquia de Roles do PortalDev
 * 
 * admin     (Professor) — Controle total do sistema
 * veteran   (Veterano)  — Controle parcial: modera fórum/devlife, mas não gerencia users
 * student   (Aluno)     — Acesso básico com limitações
 */

export type UserRole = 'admin' | 'veteran' | 'student';

// Peso da hierarquia (maior = mais poder)
const ROLE_WEIGHT: Record<UserRole, number> = {
  admin: 3,
  veteran: 2,
  student: 1,
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Professor',
  veteran: 'Veterano',
  student: 'Aluno',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  admin: 'text-red-400 bg-red-500/10 border-red-500/30',
  veteran: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  student: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
};

/** Verifica se role A tem pelo menos o nível de role B */
export function hasRole(userRole: string, requiredRole: UserRole): boolean {
  const w = ROLE_WEIGHT[userRole as UserRole] ?? 0;
  const r = ROLE_WEIGHT[requiredRole] ?? 999;
  return w >= r;
}

/** Verifica se é admin */
export function isAdmin(role: string): boolean {
  return role === 'admin';
}

/** Verifica se é veterano ou superior */
export function isModerator(role: string): boolean {
  return hasRole(role, 'veteran');
}

/**
 * Permissões por role:
 * 
 * ┌──────────────────────────────┬──────────┬──────────┬──────────┐
 * │ Ação                         │  Admin   │ Veterano │  Aluno   │
 * ├──────────────────────────────┼──────────┼──────────┼──────────┤
 * │ Ver conteúdo (home, grade)   │    ✓     │    ✓     │    ✓     │
 * │ Ver fórum e devlife          │    ✓     │    ✓     │    ✓     │
 * │ Criar tópico no fórum        │    ✓     │    ✓     │    ✓     │
 * │ Responder tópico             │    ✓     │    ✓     │    ✓     │
 * │ Curtir / comentar devlife    │    ✓     │    ✓     │    ✓     │
 * │ Criar post devlife           │    ✓     │    ✓     │    ✗     │
 * │ Editar próprio tópico/reply  │    ✓     │    ✓     │    ✓     │
 * │ Editar tópico/reply alheios  │    ✓     │    ✓     │    ✗     │
 * │ Resolver qualquer tópico     │    ✓     │    ✓     │    ✗     │
 * │ Deletar post/tópico alheio   │    ✓     │    ✓     │    ✗     │
 * │ Gerenciar usuários/roles     │    ✓     │    ✗     │    ✗     │
 * │ Acessar dashboard admin      │    ✓     │    ✗     │    ✗     │
 * └──────────────────────────────┴──────────┴──────────┴──────────┘
 */
