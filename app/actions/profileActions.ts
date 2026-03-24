'use server';

import { getSession } from '@/lib/auth';
import { encrypt } from '@/lib/session';
import { cookies } from 'next/headers';
import db from '@/lib/db';

export async function getProfile() {
  const session = await getSession();
  if (!session?.user) return null;

  const user = db.prepare(
    'SELECT id, matricula, name, turma, role, github, bio, email, linkedin FROM users WHERE id = ?'
  ).get(session.user.id) as any;

  if (!user) return null;

  return {
    id: user.id,
    matricula: user.matricula,
    name: user.name,
    turma: user.turma,
    role: user.role,
    github: user.github || '',
    bio: user.bio || '',
    email: user.email || '',
    linkedin: user.linkedin || '',
    avatar: user.github ? `https://github.com/${user.github}.png` : '',
  };
}

export async function updateProfile(data: { github?: string; bio?: string; email?: string; linkedin?: string }) {
  const session = await getSession();
  if (!session?.user) throw new Error('N\u00e3o autenticado');

  const github = (data.github || '').trim().replace(/^@/, '').replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
  const bio = (data.bio || '').trim().slice(0, 200);
  const email = (data.email || '').trim().slice(0, 100);
  const linkedin = (data.linkedin || '').trim().replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '');

  db.prepare('UPDATE users SET github = ?, bio = ?, email = ?, linkedin = ? WHERE id = ?').run(github, bio, email, linkedin, session.user.id);

  // Atualizar a sess\u00e3o com o avatar do GitHub
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get('session')?.value;
  if (sessionValue) {
    const { decrypt } = await import('@/lib/session');
    const payload = await decrypt(sessionValue);
    payload.user.github = github;
    payload.user.avatar = github ? `https://github.com/${github}.png` : '';

    const newSession = await encrypt({ user: payload.user, expires: payload.expires });
    cookieStore.set('session', newSession, {
      expires: new Date(payload.expires as string),
      httpOnly: true,
      path: '/',
    });
  }

  return { success: true, github, bio, email, linkedin };
}
