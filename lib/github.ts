/** Normaliza username ou URL do GitHub. Retorna '' se vazio, null se inválido. */
export function normalizeGithub(input: string): string | null {
  let value = (input || '').trim();
  if (!value) return '';
  value = value.replace(/^@/, '');
  value = value.replace(/^https?:\/\/(www\.)?github\.com\//i, '');
  value = value.replace(/^(www\.)?github\.com\//i, '');
  value = value.split(/[/?#]/)[0].trim();
  // Regras do GitHub: 1-39 chars, alfanumérico ou hífen, sem começar/terminar com hífen nem hífen duplo.
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(value)) return null;
  return value;
}

export function githubAvatarUrl(username: string): string {
  return `https://github.com/${encodeURIComponent(username)}.png?size=256`;
}

/** Foto exibida: avatar_url salvo, senão a foto pública do GitHub informado. */
export function profileAvatarUrl(p: { avatar_url?: string | null; github?: string | null } | null | undefined): string {
  if (!p) return '';
  if (p.avatar_url) return p.avatar_url;
  const username = p.github ? normalizeGithub(p.github) : '';
  return username ? githubAvatarUrl(username) : '';
}
