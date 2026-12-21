import { ROLE_LABELS, ROLE_COLORS, normalizeRole } from '@/lib/roles';

export function RoleBadge({ role, turma }: { role?: string | null; turma?: string | null }) {
  const r = normalizeRole(role);
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${ROLE_COLORS[r]}`}>
      {ROLE_LABELS[r]}{r === 'aluno' && turma ? ` • ${turma}` : ''}
    </span>
  );
}
