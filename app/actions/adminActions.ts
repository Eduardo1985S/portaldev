'use server';

import { getSession } from '@/lib/auth';
import db from '@/lib/db';

function assertAdmin() {
  // This is called inside server actions that already have the session
  // We'll verify in each action
}

export async function getAdminStats() {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  const totalUsers = (db.prepare('SELECT COUNT(*) as count FROM users').get() as any).count;
  const totalStudents = (db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student'").get() as any).count;
  const totalAdmins = (db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'admin'").get() as any).count;
  const totalVeterans = (db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'veteran'").get() as any).count;
  const pendingPasswords = (db.prepare('SELECT COUNT(*) as count FROM users WHERE mustChangePassword = 1').get() as any).count;

  const totalTopics = (db.prepare('SELECT COUNT(*) as count FROM topics').get() as any).count;
  const totalReplies = (db.prepare('SELECT COUNT(*) as count FROM replies').get() as any).count;
  const totalPosts = (db.prepare('SELECT COUNT(*) as count FROM devlife_posts').get() as any).count;
  const totalComments = (db.prepare('SELECT COUNT(*) as count FROM devlife_comments').get() as any).count;

  // Turmas breakdown
  const turmas = db.prepare("SELECT turma, COUNT(*) as count FROM users WHERE role = 'student' GROUP BY turma ORDER BY turma").all() as any[];

  return {
    totalUsers,
    totalStudents,
    totalAdmins,
    totalVeterans,
    pendingPasswords,
    totalTopics,
    totalReplies,
    totalPosts,
    totalComments,
    turmas,
  };
}

export async function getUsers(search?: string, roleFilter?: string, turmaFilter?: string) {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  let query = 'SELECT id, matricula, name, turma, role, mustChangePassword FROM users WHERE 1=1';
  const params: any[] = [];

  if (search && search.trim()) {
    query += ' AND (name LIKE ? OR matricula LIKE ?)';
    const term = `%${search.trim()}%`;
    params.push(term, term);
  }

  if (roleFilter && roleFilter !== 'all') {
    query += ' AND role = ?';
    params.push(roleFilter);
  }

  if (turmaFilter && turmaFilter !== 'all') {
    query += ' AND turma = ?';
    params.push(turmaFilter);
  }

  query += ' ORDER BY name ASC';

  return db.prepare(query).all(...params) as {
    id: number;
    matricula: string;
    name: string;
    turma: string;
    role: string;
    mustChangePassword: number;
  }[];
}

export async function updateUserRole(userId: number, newRole: string) {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  if (!['student', 'veteran', 'admin'].includes(newRole)) {
    throw new Error('Role inválida');
  }

  // Prevent admin from changing their own role
  if (session.user.id === userId) {
    throw new Error('Você não pode alterar seu próprio cargo');
  }

  db.prepare('UPDATE users SET role = ? WHERE id = ?').run(newRole, userId);
  return { success: true };
}

export async function resetUserPassword(userId: number) {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  const bcrypt = require('bcryptjs');
  const defaultPassword = await bcrypt.hash('Senai@2026', 10);

  db.prepare('UPDATE users SET password = ?, mustChangePassword = 1 WHERE id = ?').run(defaultPassword, userId);
  return { success: true };
}

export async function getTurmasList() {
  const session = await getSession();
  if (!session?.user || session.user.role !== 'admin') {
    throw new Error('Acesso negado');
  }

  const turmas = db.prepare('SELECT DISTINCT turma FROM users ORDER BY turma').all() as { turma: string }[];
  return turmas.map(t => t.turma);
}
