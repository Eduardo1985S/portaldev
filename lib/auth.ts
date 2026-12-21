import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { normalizeRole, type UserRole, type UserStatus } from '@/lib/roles';

export interface Profile {
  id: string;
  nome: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  turma: string | null;
  semestre_atual: number | null;
  ano_formatura: number | null;
  github: string | null;
  linkedin: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at?: string;
}

/** Usuário logado + perfil. null se sem sessão ou sem Supabase configurado. */
export async function getCurrentProfile(): Promise<Profile | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  if (!data) return null;
  return { ...data, role: normalizeRole(data.role), email: data.email || user.email || '' } as Profile;
}

/** Compat com o código antigo: { user: { id, name, role, turma, avatar, ... } } */
export async function getSession() {
  const profile = await getCurrentProfile();
  if (!profile) return null;
  return {
    user: {
      id: profile.id,
      name: profile.nome,
      email: profile.email,
      role: profile.role,
      status: profile.status,
      turma: profile.turma || '',
      semestre_atual: profile.semestre_atual,
      ano_formatura: profile.ano_formatura,
      github: profile.github || '',
      avatar: profile.avatar_url || (profile.github ? `https://github.com/${profile.github}.png` : ''),
      mustChangePassword: false,
    },
  };
}

/** Exige conta aprovada; pendente vai para /aguardando, sem login para /login. */
export async function requireApproved(): Promise<Profile> {
  if (!isSupabaseConfigured) redirect('/configuracao');
  const profile = await getCurrentProfile();
  if (!profile) redirect('/login');
  if (profile.status !== 'aprovado') redirect('/aguardando');
  return profile;
}

export async function requireProfessor(): Promise<Profile> {
  const profile = await requireApproved();
  if (profile.role !== 'professor') redirect('/');
  return profile;
}
