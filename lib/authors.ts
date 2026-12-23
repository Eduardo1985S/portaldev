/** Autores via view public_profiles (profiles completa só dono/professor leem). */
import { profileAvatarUrl } from '@/lib/github';

export async function attachAuthors(supabase: any, rows: any[], key = 'author_id') {
  const ids = [...new Set(rows.map((r) => r[key]).filter(Boolean))];
  if (!ids.length) return rows.map((r) => ({ ...r, author: null }));
  const { data } = await supabase.from('public_profiles')
    .select('id, nome, role, turma, avatar_url, github').in('id', ids);
  const map = new Map((data || []).map((p: any) => [p.id, { ...p, avatar: profileAvatarUrl(p) }]));
  return rows.map((r) => ({ ...r, author: map.get(r[key]) || null }));
}

/** image_url pode ser link externo ou caminho no bucket privado 'devlife'. */
export async function signDevlifeImages(supabase: any, rows: any[]) {
  return Promise.all(rows.map(async (r) => {
    if (!r.image_url || /^https?:\/\//.test(r.image_url)) return r;
    const { data } = await supabase.storage.from('devlife').createSignedUrl(r.image_url, 3600);
    return { ...r, image_url: data?.signedUrl || null };
  }));
}
