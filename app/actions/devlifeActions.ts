"use server";

import db from '@/lib/db';
import { getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';
import { isModerator } from '@/lib/roles';

export async function createDevlifePost(imageUrl: string, caption: string) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  if (!isModerator(session.user.role)) {
    throw new Error("Apenas veteranos e professores podem criar posts no DevLife.");
  }
  
  if (!imageUrl) throw new Error("A imagem é obrigatória.");

  const stmt = db.prepare('INSERT INTO devlife_posts (author_id, image_url, caption) VALUES (?, ?, ?)');
  const result = stmt.run(session.user.id, imageUrl, caption);
  
  revalidatePath('/');
  revalidatePath('/devlife');
  return result.lastInsertRowid;
}

export async function getDevlifePosts() {
  const session = await getSession();
  const currentUserId = session?.user?.id || 0;

  const posts = db.prepare(`
    SELECT 
      p.id, p.image_url, p.caption, p.created_at,
      u.name as author_name,
      (SELECT COUNT(*) FROM devlife_likes WHERE post_id = p.id) as likes_count,
      (SELECT COUNT(*) FROM devlife_comments WHERE post_id = p.id) as comments_count,
      EXISTS(SELECT 1 FROM devlife_likes WHERE post_id = p.id AND user_id = ?) as is_liked_by_me
    FROM devlife_posts p
    JOIN users u ON p.author_id = u.id
    ORDER BY p.created_at DESC
  `).all(currentUserId);
  return posts;
}

export async function toggleDevlifeLike(postId: number) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  const check = db.prepare('SELECT 1 FROM devlife_likes WHERE post_id = ? AND user_id = ?').get(postId, session.user.id);
  
  if (check) {
    db.prepare('DELETE FROM devlife_likes WHERE post_id = ? AND user_id = ?').run(postId, session.user.id);
  } else {
    db.prepare('INSERT INTO devlife_likes (post_id, user_id) VALUES (?, ?)').run(postId, session.user.id);
  }

  revalidatePath('/');
  revalidatePath('/devlife');
  revalidatePath(`/devlife/${postId}`);
}

export async function getDevlifePostById(postId: number) {
  const session = await getSession();
  const currentUserId = session?.user?.id || 0;

  const post = db.prepare(`
    SELECT 
      p.id, p.image_url, p.caption, p.created_at, p.author_id,
      u.name as author_name,
      (SELECT COUNT(*) FROM devlife_likes WHERE post_id = p.id) as likes_count,
      EXISTS(SELECT 1 FROM devlife_likes WHERE post_id = p.id AND user_id = ?) as is_liked_by_me
    FROM devlife_posts p
    JOIN users u ON p.author_id = u.id
    WHERE p.id = ?
  `).get(currentUserId, postId);

  return post;
}

export async function getDevlifeComments(postId: number) {
  return db.prepare(`
    SELECT c.id, c.content, c.created_at, c.author_id, u.name as author_name
    FROM devlife_comments c
    JOIN users u ON c.author_id = u.id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
  `).all(postId);
}

export async function createDevlifeComment(postId: number, content: string) {
  const session = await getSession();
  if (!session?.user) throw new Error("Não autorizado.");

  if (!content || content.trim().length === 0) {
    throw new Error("O comentário não pode estar vazio.");
  }

  db.prepare('INSERT INTO devlife_comments (post_id, author_id, content) VALUES (?, ?, ?)').run(postId, session.user.id, content);
  
  revalidatePath(`/devlife/${postId}`);
  revalidatePath('/devlife');
  revalidatePath('/');
}
