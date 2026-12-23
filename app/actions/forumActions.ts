"use server";
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireApproved } from '@/lib/auth';
import { attachAuthors } from '@/lib/authors';

const TOPIC_SELECT = '*, replies_count:forum_replies(count)';

function mapTopic(t: any) {
  if (!t) return null;
  return {
    ...t,
    author_name: t.author?.nome || 'Membro',
    author_role: t.author?.role || 'aluno',
    author_turma: t.author?.turma || '',
    author_avatar: t.author?.avatar || '',
    replies: t.replies_count?.[0]?.count ?? 0,
    is_resolved: Boolean(t.is_resolved),
  };
}

export async function createTopic(data: FormData) {
  const profile = await requireApproved();
  const supabase = await createClient();
  const title = String(data.get('title') || '').trim();
  const content = String(data.get('content') || '').trim();
  const category = String(data.get('category') || 'Geral').trim();
  const tags = String(data.get('tags') || '').trim();
  const subjectId = String(data.get('subject_id') || '').trim() || null;
  if (!title || !content) throw new Error('Título e conteúdo são obrigatórios.');
  const { data: topic, error } = await supabase!.from('forum_topics')
    .insert({ author_id: profile.id, title, content, category, tags, subject_id: subjectId })
    .select('id').single();
  if (error) throw new Error('Não foi possível criar o tópico.');
  revalidatePath('/'); revalidatePath('/forum');
  redirect(`/forum/${topic.id}`);
}

export async function getTopics() {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('forum_topics').select(TOPIC_SELECT)
    .order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(100);
  return (await attachAuthors(supabase, data || [])).map(mapTopic);
}

export async function getLatestTopics(limit = 3) {
  const topics = await getTopics();
  return topics.slice(0, limit);
}

export async function getTopicById(id: string) {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('forum_topics').select(TOPIC_SELECT).eq('id', id).single();
  if (data) await supabase!.rpc('increment_topic_views', { topic_id: id });
  return data ? mapTopic((await attachAuthors(supabase, [data]))[0]) : null;
}

export async function getRepliesByTopicId(topicId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('forum_replies').select('*')
    .eq('topic_id', topicId).order('is_solution', { ascending: false }).order('created_at');
  return (await attachAuthors(supabase, data || [])).map((r: any) => ({
    ...r, author_name: r.author?.nome || 'Membro', author_role: r.author?.role || 'aluno',
    author_turma: r.author?.turma || '', author_avatar: r.author?.avatar || '', is_solution: Boolean(r.is_solution),
  }));
}

export async function createReply(topicId: string, content: string) {
  const profile = await requireApproved();
  if (!content.trim()) throw new Error('Escreva sua resposta.');
  const supabase = await createClient();
  const { error } = await supabase!.from('forum_replies')
    .insert({ topic_id: topicId, author_id: profile.id, content: content.trim() });
  if (error) throw new Error('Não foi possível responder.');
  revalidatePath(`/forum/${topicId}`); revalidatePath('/forum'); revalidatePath('/');
}

export async function markSolution(replyId: string, topicId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.rpc('mark_solution', { reply_id: replyId });
  if (error) throw new Error('Só quem abriu a dúvida ou o professor pode marcar a solução.');
  revalidatePath(`/forum/${topicId}`); revalidatePath('/forum');
}

export async function resolveTopic(topicId: string) {
  const profile = await requireApproved();
  const supabase = await createClient();
  const { data: topic } = await supabase!.from('forum_topics').select('author_id').eq('id', topicId).single();
  if (!topic || (topic.author_id !== profile.id && profile.role !== 'professor')) {
    throw new Error('Só quem abriu a dúvida ou o professor pode resolver.');
  }
  await supabase!.from('forum_topics').update({ is_resolved: true }).eq('id', topicId);
  revalidatePath(`/forum/${topicId}`); revalidatePath('/forum'); revalidatePath('/');
}

export async function editTopic(topicId: string, data: FormData) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('forum_topics').update({
    title: String(data.get('title') || '').trim(),
    content: String(data.get('content') || '').trim(),
    category: String(data.get('category') || 'Geral').trim(),
    tags: String(data.get('tags') || '').trim(),
  }).eq('id', topicId);
  if (error) throw new Error('Não foi possível editar. Só o autor ou o professor edita.');
  revalidatePath(`/forum/${topicId}`); revalidatePath('/forum');
  redirect(`/forum/${topicId}`);
}

export async function editReply(replyId: string, topicId: string, content: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('forum_replies').update({ content: content.trim() }).eq('id', replyId);
  if (error) throw new Error('Não foi possível editar a resposta.');
  revalidatePath(`/forum/${topicId}`);
}

export async function deleteTopic(topicId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('forum_topics').delete().eq('id', topicId);
  if (error) throw new Error('Não foi possível apagar o tópico.');
  revalidatePath('/forum'); revalidatePath('/');
  redirect('/forum');
}

export async function deleteReply(replyId: string, topicId: string) {
  await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('forum_replies').delete().eq('id', replyId);
  if (error) throw new Error('Não foi possível apagar a resposta.');
  revalidatePath(`/forum/${topicId}`);
}

export async function togglePinTopic(topicId: string, pinned: boolean) {
  const profile = await requireApproved();
  if (profile.role !== 'professor') throw new Error('Só o professor fixa tópicos.');
  const supabase = await createClient();
  await supabase!.from('forum_topics').update({ pinned }).eq('id', topicId);
  revalidatePath('/forum'); revalidatePath(`/forum/${topicId}`);
}
