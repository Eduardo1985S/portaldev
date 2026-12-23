'use client';

import React, { useEffect, useState } from 'react';
import { Icon } from '@/components/Icon';
import { getProfile, updateProfile, useGithubPhoto } from '@/app/actions/profileActions';
import { normalizeGithub, githubAvatarUrl } from '@/lib/github';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/roles';

export default function ProfileForm() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [github, setGithub] = useState('');
  const [bio, setBio] = useState('');
  const [email, setEmail] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [saved, setSaved] = useState(false);
  const [avatar, setAvatar] = useState('');
  const [usingPhoto, setUsingPhoto] = useState(false);
  const [error, setError] = useState('');
  const [photoSaved, setPhotoSaved] = useState(false);

  useEffect(() => {
    getProfile().then((p) => {
      if (p) {
        setProfile(p);
        setGithub(p.github);
        setBio(p.bio);
        setEmail(p.email);
        setLinkedin(p.linkedin);
        setAvatar(p.avatar || '');
      }
      setLoading(false);
    });
  }, []);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    setError('');
    try {
      const result = await updateProfile({ github, bio, linkedin });
      if (result.success) {
        setGithub(result.github);
        setAvatar(result.avatar || '');
        setProfile((prev: any) => ({ ...prev, github: result.github, bio: result.bio, linkedin: result.linkedin }));
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (e: any) {
      setError(e?.message || 'Não foi possível salvar o perfil.');
    } finally {
      setSaving(false);
    }
  }

  async function handleUseGithubPhoto() {
    setUsingPhoto(true);
    setError('');
    setPhotoSaved(false);
    try {
      const result = await useGithubPhoto(github);
      setGithub(result.github);
      setAvatar(result.avatar);
      setProfile((prev: any) => ({ ...prev, github: result.github }));
      setPhotoSaved(true);
      setTimeout(() => setPhotoSaved(false), 4000);
    } catch (e: any) {
      setError(e?.message || 'Não foi possível usar a foto do GitHub.');
    } finally {
      setUsingPhoto(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!profile) return null;

  const githubUsername = normalizeGithub(github);
  const avatarUrl = avatar || (githubUsername ? githubAvatarUrl(githubUsername) : '');

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Icon name="person" className="text-3xl text-brand-500" />
        <div>
          <h1 className="text-3xl font-black text-white font-display">Meu Perfil</h1>
          <p className="text-slate-400 text-sm">Edite suas informa\u00e7\u00f5es pessoais</p>
        </div>
      </div>

      {/* Card do perfil */}
      <div className="bg-surface-card border border-surface-border rounded-2xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-brand-600 via-brand-500 to-accent-blue relative">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 -mt-12">
            <div className="relative">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={profile.name}
                  className="w-24 h-24 rounded-full border-4 border-surface-card bg-surface-dark object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-surface-card bg-brand-600 flex items-center justify-center text-white text-3xl font-bold">
                  {profile.name.charAt(0)}
                </div>
              )}
              {githubUsername && (
                <div className="absolute -bottom-1 -right-1 bg-surface-card rounded-full p-1 border border-surface-border">
                  <Icon name="check_circle" className="text-emerald-500 text-lg" fill />
                </div>
              )}
            </div>
            <div className="sm:mt-14 space-y-1">
              <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${ROLE_COLORS[profile.role as keyof typeof ROLE_COLORS] || ROLE_COLORS.aluno}`}>
                  {ROLE_LABELS[profile.role as keyof typeof ROLE_LABELS] || 'Aluno'}
                </span>
                <span className="text-slate-500 text-sm">{profile.turma}</span>
                <span className="text-slate-600">\u2022</span>
                <span className="text-slate-500 text-sm">{profile.turma || profile.email}</span>
              </div>
              {/* Links sociais inline */}
              <div className="flex items-center gap-3 mt-2">
                {githubUsername && (
                  <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                  </a>
                )}
                {linkedin && (
                  <a href={`https://linkedin.com/in/${linkedin}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="text-slate-400 hover:text-emerald-500 transition-colors">
                    <Icon name="mail" className="text-xl" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formul\u00e1rio */}
      <div className="bg-surface-card border border-surface-border rounded-2xl p-6 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Icon name="edit" className="text-brand-500" />
          Editar Perfil
        </h3>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Icon name="mail" className="text-brand-500 text-lg" />
            E-mail
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="w-full bg-surface-dark border border-surface-border rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
          />
        </div>

        {/* GitHub */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </label>
          <input
            type="text"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            placeholder="seu-usuario ou github.com/seu-usuario"
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full bg-surface-dark border border-surface-border rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
          />
          <p className="text-xs text-slate-500">Informe só o usuário ou cole a URL do seu GitHub.</p>
          {githubUsername ? (
            <div className="flex flex-wrap items-center gap-3 mt-3 p-3 bg-surface-dark rounded-xl border border-surface-border">
              <img
                src={githubAvatarUrl(githubUsername)}
                alt="Foto do GitHub"
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white font-medium">Foto do GitHub</p>
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-500 hover:underline break-all"
                >
                  github.com/{githubUsername}
                </a>
              </div>
              <button
                type="button"
                onClick={handleUseGithubPhoto}
                disabled={usingPhoto}
                className="min-h-[44px] bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white text-sm font-bold py-2 px-4 rounded-xl transition-all flex items-center gap-2"
              >
                {usingPhoto ? 'Buscando foto...' : 'Usar foto do GitHub'}
              </button>
              {photoSaved && (
                <span className="flex items-center gap-1 text-emerald-500 text-sm font-medium">
                  <Icon name="check_circle" fill />
                  Foto do GitHub aplicada ao perfil!
                </span>
              )}
            </div>
          ) : github.trim() ? (
            <p className="text-sm text-red-400">GitHub inválido. Informe só o usuário (ex.: Eduardo1985S) ou a URL github.com/usuario.</p>
          ) : null}
        </div>

        {/* LinkedIn */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">linkedin.com/in/</span>
            <input
              type="text"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="seu-perfil"
              className="w-full bg-surface-dark border border-surface-border rounded-xl py-3 pl-32 pr-4 text-white placeholder-slate-600 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Icon name="info" className="text-brand-500 text-lg" />
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Conte um pouco sobre voc\u00ea..."
            maxLength={200}
            rows={3}
            className="w-full bg-surface-dark border border-surface-border rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all resize-none"
          />
          <p className="text-xs text-slate-600 text-right">{bio.length}/200</p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">{error}</p>
        )}

        {/* Bot\u00e3o salvar */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-bold py-3 px-8 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-brand-600/20"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                Salvando...
              </>
            ) : (
              <>
                <Icon name="save" />
                Salvar Perfil
              </>
            )}
          </button>
          {saved && (
            <span className="flex items-center gap-1 text-emerald-500 text-sm font-medium animate-pulse">
              <Icon name="check_circle" fill />
              Perfil atualizado!
            </span>
          )}
        </div>
      </div>

      {/* Info card - somente leitura */}
      <div className="bg-surface-card border border-surface-border rounded-2xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Icon name="lock" className="text-slate-500" />
          Informa\u00e7\u00f5es da Conta
          <span className="text-xs text-slate-500 font-normal ml-2">(somente administrador pode alterar)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-3 text-slate-400">
            <Icon name="person" className="text-lg" />
            <div>
              <p className="text-slate-500 text-xs">Nome</p>
              <p className="text-white font-medium">{profile.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <Icon name="badge" className="text-lg" />
            <div>
              <p className="text-slate-500 text-xs">Matr\u00edcula</p>
              <p className="text-white font-medium">{profile.turma || profile.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <Icon name="school" className="text-lg" />
            <div>
              <p className="text-slate-500 text-xs">Turma</p>
              <p className="text-white font-medium">{profile.turma}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <Icon name="shield" className="text-lg" />
            <div>
              <p className="text-slate-500 text-xs">Cargo</p>
              <p className="text-white font-medium">{ROLE_LABELS[profile.role as keyof typeof ROLE_LABELS] || 'Aluno'}</p>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t border-surface-border">
          <a href="/change-password" className="text-brand-500 hover:underline text-sm font-medium flex items-center gap-1">
            <Icon name="lock" className="text-sm" />
            Alterar senha
          </a>
        </div>
      </div>
    </div>
  );
}
