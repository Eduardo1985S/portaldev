"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { getCurrentProfile, requireApproved } from '@/lib/auth';

export async function getProfile() {
  const profile = await getCurrentProfile();
  if (!profile) return null;
  const supabase = await createClient();
  let solutions = 0;
  if (supabase) {
    const { count } = await supabase.from('forum_replies')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', profile.id).eq('is_solution', true);
    solutions = count || 0;
  }
  return {
    id: profile.id, name: profile.nome, email: profile.email,
    turma: profile.turma || '', role: profile.role, status: profile.status,
    semestre_atual: profile.semestre_atual, ano_formatura: profile.ano_formatura,
    github: profile.github || '', bio: profile.bio || '', linkedin: profile.linkedin || '',
    avatar: profile.avatar_url || (profile.github ? `https://github.com/${profile.github}.png` : ''),
    solutions,
  };
}

export async function updateProfile(data: { github?: string; bio?: string; linkedin?: string; nome?: string }) {
  const profile = await requireApproved();
  const github = (data.github || '').trim().replace(/^@/, '').replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '').slice(0, 60);
  const bio = (data.bio || '').trim().slice(0, 280);
  const linkedin = (data.linkedin || '').trim().replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '').slice(0, 80);
  const supabase = await createClient();
  const patch: any = { github: github || null, bio: bio || null, linkedin: linkedin || null };
  if (data.nome?.trim()) patch.nome = data.nome.trim().slice(0, 80);
  const { error } = await supabase!.from('profiles').update(patch).eq('id', profile.id);
  if (error) throw new Error('Não foi possível salvar o perfil.');
  revalidatePath('/profile'); revalidatePath('/');
  return { success: true, github, bio, linkedin };
}
