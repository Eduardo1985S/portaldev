"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { getCurrentProfile, requireApproved } from '@/lib/auth';
import { normalizeGithub, githubAvatarUrl, profileAvatarUrl } from '@/lib/github';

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
    avatar: profileAvatarUrl(profile),
    solutions,
  };
}

/** Confere se o usuário existe no GitHub e devolve a foto pública dele. */
async function fetchGithubAvatar(username: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'PortalDev' },
      cache: 'no-store',
    });
  } catch {
    throw new Error('Não consegui falar com o GitHub agora. Tente de novo em instantes.');
  }
  if (response.status === 404) {
    throw new Error(`Usuário "${username}" não encontrado no GitHub. Confira o nome e tente de novo.`);
  }
  if (!response.ok) {
    throw new Error('O GitHub não respondeu como esperado agora. Tente de novo em instantes.');
  }
  const data = await response.json().catch(() => null);
  return (data?.avatar_url as string) || githubAvatarUrl(username);
}

function revalidateProfile() {
  revalidatePath('/profile'); revalidatePath('/'); revalidatePath('/dashboard');
  revalidatePath('/devlife'); revalidatePath('/forum');
}

export async function updateProfile(data: { github?: string; bio?: string; linkedin?: string; nome?: string }) {
  const profile = await requireApproved();
  const github = normalizeGithub(data.github || '');
  if (github === null) {
    throw new Error('GitHub inválido. Informe só o usuário (ex.: Eduardo1985S) ou a URL github.com/usuario.');
  }
  const bio = (data.bio || '').trim().slice(0, 280);
  const linkedin = (data.linkedin || '').trim().replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '').slice(0, 80);
  const supabase = await createClient();
  const patch: any = { github: github || null, bio: bio || null, linkedin: linkedin || null };
  if (github) {
    // Salvar com GitHub já usa a foto pública dele como foto do portal.
    patch.avatar_url = await fetchGithubAvatar(github);
  } else if (profile.github) {
    patch.avatar_url = null;
  }
  if (data.nome?.trim()) patch.nome = data.nome.trim().slice(0, 80);
  const { error } = await supabase!.from('profiles').update(patch).eq('id', profile.id);
  if (error) throw new Error('Não foi possível salvar o perfil.');
  revalidateProfile();
  return { success: true, github, bio, linkedin, avatar: patch.avatar_url || '' };
}

/** Botão "Usar foto do GitHub": valida o usuário e salva github + foto no perfil. */
export async function useGithubPhoto(input: string) {
  const profile = await requireApproved();
  const github = normalizeGithub(input || '');
  if (!github) {
    throw new Error('Informe seu usuário do GitHub (ex.: Eduardo1985S) ou a URL github.com/usuario.');
  }
  const avatar = await fetchGithubAvatar(github);
  const supabase = await createClient();
  const { error } = await supabase!.from('profiles')
    .update({ github, avatar_url: avatar }).eq('id', profile.id);
  if (error) throw new Error('Não foi possível salvar a foto do GitHub no perfil.');
  revalidateProfile();
  return { success: true, github, avatar };
}
