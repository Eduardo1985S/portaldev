"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireApproved } from '@/lib/auth';
import { attachAuthors, signDevlifeImages } from '@/lib/authors';

const POST_SELECT = '*, likes:devlife_likes(count), comments:devlife_comments(count)';

function mapPost(p: any, myId: string, likedIds: Set<string>) {
  if (!p) return null;
  return {
    ...p,
    author_name: p.author?.nome || 'Membro',
    author_role: p.author?.role || 'aluno',
    author_turma: p.author?.turma || '',
    author_avatar: p.author?.avatar || '',
    likes_count: p.likes?.[0]?.count ?? 0,
    comments_count: p.comments?.[0]?.count ?? 0,
    is_liked_by_me: likedIds.has(p.id),
  };
}

async function likedSet(supabase: any, myId: string) {
  const { data } = await supabase.from('devlife_likes').select('post_id').eq('user_id', myId);
  return new Set<string>((data || []).map((l: any) => l.post_id));
}

export async function createDevlifePost(imageUrl: string, caption: string) {
  const profile = await requireApproved();
  if (!caption.trim() && !imageUrl.trim()) throw new Error('Escreva algo ou adicione uma foto.');
  const supabase = await createClient();
  const { data, error } = await supabase!.from('devlife_posts')
    .insert({ author_id: profile.id, image_url: imageUrl.trim() || null, caption: caption.trim() })
    .select('id').single();
  if (error) throw new Error('Não foi possível publicar.');
  revalidatePath('/'); revalidatePath('/devlife');
  return data.id;
}

export async function getDevlifePosts() {
  const profile = await requireApproved();
  const supabase = await createClient();
  const [{ data }, liked] = await Promise.all([
    supabase!.from('devlife_posts').select(POST_SELECT)
      .order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(60),
    likedSet(supabase, profile.id),
  ]);
  const rows = await signDevlifeImages(supabase, await attachAuthors(supabase, data || []));
  return rows.map((p: any) => mapPost(p, profile.id, liked));
}

export async function toggleDevlifeLike(postId: string) {
  const profile = await requireApproved();
  const supabase = await createClient();
  const { data: existing } = await supabase!.from('devlife_likes')
    .select('post_id').eq('post_id', postId).eq('user_id', profile.id).maybeSingle();
  if (existing) {
    await supabase!.from('devlife_likes').delete().eq('post_id', postId).eq('user_id', profile.id);
  } else {
    await supabase!.from('devlife_likes').insert({ post_id: postId, user_id: profile.id });
  }
  revalidatePath('/'); revalidatePath('/devlife'); revalidatePath(`/devlife/${postId}`);
}

export async function getDevlifePostById(postId: string) {
  const profile = await requireApproved();
  const supabase = await createClient();
  const [{ data }, liked] = await Promise.all([
    supabase!.from('devlife_posts').select(POST_SELECT).eq('id', postId).single(),
    likedSet(supabase, profile.id),
  ]);
  if (!data) return null;
  const [row] = await signDevlifeImages(supabase, await attachAuthors(supabase, [data]));
  return mapPost(row, profile.id, liked);
}

export async function getDevlifeComments(postId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('devlife_comments').select('*')
    .eq('post_id', postId).order('created_at');
  return (await attachAuthors(supabase, data || [])).map((c: any) => ({
    ...c, author_name: c.author?.nome || 'Membro', author_role: c.author?.role || 'aluno', author_avatar: c.author?.avatar || '',
  }));
}

export async function createDevlifeComment(postId: string, content: string) {
  const profile = await requireApproved();
  if (!content.trim()) throw new Error('Escreva seu comentário.');
  const supabase = await createClient();
  const { error } = await supabase!.from('devlife_comments')
    .insert({ post_id: postId, author_id: profile.id, content: content.trim() });
  if (error) throw new Error('Não foi possível comentar.');
  revalidatePath(`/devlife/${postId}`); revalidatePath('/devlife'); revalidatePath('/');
}

export async function deleteDevlifePost(postId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('devlife_posts').delete().eq('id', postId);
  if (error) throw new Error('Não foi possível apagar o post.');
  revalidatePath('/devlife'); revalidatePath('/');
}

export async function deleteDevlifeComment(commentId: string, postId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('devlife_comments').delete().eq('id', commentId);
  if (error) throw new Error('Não foi possível apagar o comentário.');
  revalidatePath(`/devlife/${postId}`);
}
