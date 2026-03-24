import db from './db';
import bcrypt from 'bcryptjs';
import { encrypt, decrypt, getSession } from './session';
import { cookies } from 'next/headers';

export async function login(matricula: string, pass: string) {
  const user = db.prepare('SELECT * FROM users WHERE matricula = ?').get(matricula) as any;
  if (!user) return null;
  
  const passwordsMatch = bcrypt.compareSync(pass, user.password);
  if (!passwordsMatch) return null;

  // Create the session payload
  const sessionUser = {
    id: user.id,
    matricula: user.matricula,
    name: user.name,
    turma: user.turma,
    role: user.role,
    mustChangePassword: user.mustChangePassword === 1,
    github: user.github || '',
    avatar: user.github ? `https://github.com/${user.github}.png` : '',
  };

  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
  const session = await encrypt({ user: sessionUser, expires });

  // Save the session in a cookie
  const cookieStore = await cookies();
  cookieStore.set('session', session, { expires, httpOnly: true, path: '/' });
  
  return sessionUser;
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set('session', '', { expires: new Date(0), path: '/' });
}

export { getSession }; // just export proxy so existing code keeps working

export async function changePassword(matricula: string, newPasswordStr: string) {
  const hash = bcrypt.hashSync(newPasswordStr, 10);
  db.prepare('UPDATE users SET password = ?, mustChangePassword = 0 WHERE matricula = ?').run(hash, matricula);
  
  // Re-fetch and update session
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get('session')?.value;
  if (sessionValue) {
      const payload = await decrypt(sessionValue);
      payload.user.mustChangePassword = false;
      
      const session = await encrypt({ user: payload.user, expires: payload.expires });
      cookieStore.set('session', session, { expires: new Date(payload.expires as string), httpOnly: true, path: '/' });
  }
}
