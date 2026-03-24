"use server";

import db from '@/lib/db';
import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { isModerator } from '@/lib/roles';

export async function createTopic(data: FormData) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado");

  const title = data.get('title') as string;
  const content = data.get('content') as string;
  const category = data.get('category') as string || 'Geral';
  const tags = data.get('tags') as string || '';

  if (!title || !content) {
    throw new Error("Título e conteúdo são obrigatórios.");
  }

  db.prepare(`
    INSERT INTO topics (title, content, category, author_id, tags)
    VALUES (?, ?, ?, ?, ?)
  `).run(title, content, category, session.user.id, tags);

  revalidatePath('/');
  revalidatePath('/forum');
  redirect('/forum');
}

export async function getTopics() {
  return db.prepare(`
    SELECT t.*, u.name as author_name, u.matricula as author_matricula
    FROM topics t
    JOIN users u ON t.author_id = u.id
    ORDER BY t.created_at DESC
  `).all();
}

export async function getLatestTopics(limit = 3) {
  return db.prepare(`
    SELECT t.*, u.name as author_name, u.matricula as author_matricula
    FROM topics t
    JOIN users u ON t.author_id = u.id
    ORDER BY t.created_at DESC
    LIMIT ?
  `).all(limit);
}

export async function getTopicById(id: number) {
  return db.prepare(`
    SELECT t.*, u.name as author_name, u.matricula as author_matricula
    FROM topics t
    JOIN users u ON t.author_id = u.id
    WHERE t.id = ?
  `).get(id);
}

export async function getRepliesByTopicId(topicId: number) {
  return db.prepare(`
    SELECT r.*, u.name as author_name
    FROM replies r
    JOIN users u ON r.author_id = u.id
    WHERE r.topic_id = ?
    ORDER BY r.created_at ASC
  `).all(topicId);
}

export async function createReply(topicId: number, content: string) {
  const session = await getSession();
  if (!session?.user) throw new Error("Apenas usuários logados podem responder.");

  const topic = db.prepare('SELECT author_id FROM topics WHERE id = ?').get(topicId) as any;
  if (!topic) throw new Error("Tópico não encontrado.");

  if (topic.author_id === session.user.id) {
    throw new Error("Você não pode responder ao seu próprio tópico.");
  }

  if (!content || content.trim().length === 0) {
    throw new Error("A resposta não pode estar vazia.");
  }

  const insert = db.transaction(() => {
    db.prepare(`
      INSERT INTO replies (topic_id, author_id, content) 
      VALUES (?, ?, ?)
    `).run(topicId, session.user.id, content);

    db.prepare(`
      UPDATE topics SET replies = replies + 1 WHERE id = ?
    `).run(topicId);
  });

  insert();

  revalidatePath(`/forum/${topicId}`);
  revalidatePath('/forum');
  revalidatePath('/');
}

export async function resolveTopic(topicId: number) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  const topic = db.prepare('SELECT author_id FROM topics WHERE id = ?').get(topicId) as any;
  if (!topic) throw new Error("Tópico não encontrado.");

  if (topic.author_id !== session.user.id && !isModerator(session.user.role)) {
    throw new Error("Apenas o autor, veteranos ou professores podem marcar como resolvido.");
  }

  db.prepare('UPDATE topics SET is_resolved = 1 WHERE id = ?').run(topicId);

  revalidatePath(`/forum/${topicId}`);
  revalidatePath('/forum');
  revalidatePath('/');
}

export async function editTopic(topicId: number, data: FormData) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  const topic = db.prepare('SELECT author_id FROM topics WHERE id = ?').get(topicId) as any;
  if (!topic) throw new Error("Tópico não encontrado.");

  if (topic.author_id !== session.user.id && !isModerator(session.user.role)) {
    throw new Error("Apenas o autor, veteranos ou professores podem editar este tópico.");
  }

  const title = data.get('title') as string;
  const content = data.get('content') as string;
  const category = data.get('category') as string || 'Geral';
  const tags = data.get('tags') as string || '';

  if (!title || !content) {
    throw new Error("Título e conteúdo são obrigatórios.");
  }

  db.prepare(`
    UPDATE topics 
    SET title = ?, content = ?, category = ?, tags = ?
    WHERE id = ?
  `).run(title, content, category, tags, topicId);

  revalidatePath(`/forum/${topicId}`);
  revalidatePath('/forum');
  revalidatePath('/');
  redirect(`/forum/${topicId}`);
}

export async function editReply(replyId: number, topicId: number, content: string) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  const reply = db.prepare('SELECT author_id FROM replies WHERE id = ?').get(replyId) as any;
  if (!reply) throw new Error("Resposta não encontrada.");

  if (reply.author_id !== session.user.id && !isModerator(session.user.role)) {
    throw new Error("Apenas o autor, veteranos ou professores podem editar esta resposta.");
  }

  if (!content || content.trim().length === 0) {
    throw new Error("A resposta não pode estar vazia.");
  }

  db.prepare('UPDATE replies SET content = ? WHERE id = ?').run(content, replyId);

  revalidatePath(`/forum/${topicId}`);
}
