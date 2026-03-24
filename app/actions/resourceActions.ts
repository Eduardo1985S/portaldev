'use server';

import { getSession } from '@/lib/auth';
import db from '@/lib/db';

export async function createResource(data: {
  title: string;
  description: string;
  category: string;
  type: string;
  level: string;
  duration?: string;
  link?: string;
  thumbnail?: string;
}) {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  const result = db.prepare(
    `INSERT INTO resources (title, description, category, type, level, duration, link, thumbnail, author_id, author_name)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    data.title,
    data.description,
    data.category,
    data.type,
    data.level,
    data.duration || null,
    data.link || null,
    data.thumbnail || null,
    session.user.id,
    session.user.name
  );

  return { success: true, id: result.lastInsertRowid };
}

export async function getDbResources() {
  const rows = db.prepare(
    'SELECT * FROM resources ORDER BY created_at DESC'
  ).all() as any[];

  return rows.map(r => mapDbResource(r));
}

export async function getResourceById(dbId: string) {
  const row = db.prepare('SELECT * FROM resources WHERE id = ?').get(dbId) as any;
  if (!row) return null;
  return mapDbResource(row);
}

function mapDbResource(r: any) {
  // Buscar github do autor para usar avatar real
  const authorUser = db.prepare('SELECT github FROM users WHERE id = ?').get(r.author_id) as any;
  const github = authorUser?.github || '';

  return {
    id: `db-${r.id}`,
    title: r.title,
    description: r.description,
    category: r.category,
    type: r.type as 'Material' | 'Video' | 'Lab',
    level: r.level as 'Iniciante' | 'Intermediário' | 'Avançado',
    duration: r.duration || '',
    link: r.link || '',
    thumbnail: r.thumbnail || '',
    author: {
      name: r.author_name || 'Professor',
      avatar: github ? `https://github.com/${github}.png` : '',
      role: 'Professor',
    },
    fromDb: true,
    createdAt: r.created_at,
  };
}
