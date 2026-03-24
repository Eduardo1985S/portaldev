'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { RESOURCE_CATEGORIES } from '@/constants';
import { createResource } from '@/app/actions/resourceActions';

const CONTENT_TYPES = [
  { value: 'Material', label: 'PDF / Apostila', icon: 'picture_as_pdf', description: 'Documento em PDF, apostila ou slide' },
  { value: 'Video', label: 'Vídeo-Aula', icon: 'play_circle', description: 'Aula gravada ou tutorial em vídeo' },
  { value: 'Slide', label: 'Slide / Apresentação', icon: 'slideshow', description: 'Apresentação de slides (PPT, Google Slides)' },
  { value: 'Lab', label: 'Laboratório Prático', icon: 'science', description: 'Exercício prático ou atividade hands-on' },
  { value: 'Link', label: 'Link Externo', icon: 'link', description: 'Referência para site, documentação ou artigo' },
];

const LEVELS = [
  { value: 'Iniciante', icon: 'star_half', color: 'text-accent-green' },
  { value: 'Intermediário', icon: 'star', color: 'text-accent-yellow' },
  { value: 'Avançado', icon: 'auto_awesome', color: 'text-accent-red' },
];

function extractVideoThumbnail(url: string): string | null {
  // YouTube: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
  }
  // Vimeo: vimeo.com/ID
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://vumbnail.com/${vimeoMatch[1]}.jpg`;
  }
  return null;
}

export default function CreateResourceForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [contentType, setContentType] = useState('');
  const [level, setLevel] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [link, setLink] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectedCat = RESOURCE_CATEGORIES.find(c => c.id === category);
  const selectedType = CONTENT_TYPES.find(c => c.value === contentType);
  const isVideo = contentType === 'Video';
  const videoThumbnail = isVideo && link ? extractVideoThumbnail(link) : null;

  const canProceedStep1 = category !== '';
  const canProceedStep2 = contentType !== '';
  const canProceedStep3 = level !== '';
  const canSubmit = title.trim() && description.trim();

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);

    try {
      await createResource({
        title: title.trim(),
        description: description.trim(),
        category,
        type: contentType,
        level,
        duration: duration.trim() || undefined,
        link: link.trim() || undefined,
        thumbnail: videoThumbnail || undefined,
      });
      setSuccess(true);
      setTimeout(() => {
        router.push('/resources');
      }, 2000);
    } catch {
      alert('Erro ao salvar material.');
    }
    setSubmitting(false);
  };

  if (success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-accent-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="check_circle" className="text-accent-green text-5xl" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Material Criado!</h2>
          <p className="text-slate-400">Redirecionando para a lista de materiais...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/resources" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-brand-500 transition-colors mb-4">
          <Icon name="arrow_back" className="text-lg" />
          Voltar aos Materiais
        </Link>
        <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
          <Icon name="add_circle" className="text-brand-500 text-4xl" />
          Novo Material
        </h1>
        <p className="text-slate-400 mt-1">Adicione um novo conteúdo para os alunos.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {[
          { n: 1, label: 'Matéria' },
          { n: 2, label: 'Tipo' },
          { n: 3, label: 'Nível' },
          { n: 4, label: 'Detalhes' },
        ].map((s, i) => (
          <React.Fragment key={s.n}>
            <button
              onClick={() => {
                if (s.n < step) setStep(s.n);
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                step === s.n
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                  : step > s.n
                  ? 'bg-accent-green/20 text-accent-green cursor-pointer'
                  : 'bg-surface-card text-slate-500 border border-surface-border'
              }`}
            >
              {step > s.n ? (
                <Icon name="check_circle" className="text-base" />
              ) : (
                <span className="w-5 h-5 rounded-full bg-current/20 flex items-center justify-center text-xs">{s.n}</span>
              )}
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < 3 && <div className={`flex-1 h-0.5 rounded ${step > s.n ? 'bg-accent-green/50' : 'bg-surface-border'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Choose Subject */}
      {step === 1 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Escolha a Matéria</h2>
          <p className="text-sm text-slate-400 mb-6">Selecione a disciplina relacionada ao conteúdo.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {RESOURCE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center ${
                  category === cat.id
                    ? 'border-brand-500 bg-brand-500/10 text-brand-500 shadow-lg shadow-brand-500/10'
                    : 'border-surface-border bg-surface-card text-slate-400 hover:border-brand-500/50 hover:text-white'
                }`}
              >
                <Icon name={cat.icon} className="text-3xl" />
                <span className="text-sm font-semibold leading-tight">{cat.name}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <button
              onClick={() => canProceedStep1 && setStep(2)}
              disabled={!canProceedStep1}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-400 text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Próximo
              <Icon name="arrow_forward" className="text-lg" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Choose Content Type */}
      {step === 2 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Tipo de Conteúdo</h2>
          <p className="text-sm text-slate-400 mb-6">Qual formato tem esse material?</p>
          <div className="flex flex-col gap-3">
            {CONTENT_TYPES.map(ct => (
              <button
                key={ct.value}
                onClick={() => setContentType(ct.value)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  contentType === ct.value
                    ? 'border-brand-500 bg-brand-500/10 shadow-lg shadow-brand-500/10'
                    : 'border-surface-border bg-surface-card hover:border-brand-500/50'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  contentType === ct.value ? 'bg-brand-500/20' : 'bg-surface-border'
                }`}>
                  <Icon name={ct.icon} className={`text-2xl ${contentType === ct.value ? 'text-brand-500' : 'text-slate-400'}`} />
                </div>
                <div>
                  <p className={`font-bold text-sm ${contentType === ct.value ? 'text-brand-500' : 'text-white'}`}>{ct.label}</p>
                  <p className="text-xs text-slate-500">{ct.description}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(1)} className="flex items-center gap-2 px-4 py-2.5 text-slate-400 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Icon name="arrow_back" className="text-lg" />
              Voltar
            </button>
            <button
              onClick={() => canProceedStep2 && setStep(3)}
              disabled={!canProceedStep2}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-400 text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Próximo
              <Icon name="arrow_forward" className="text-lg" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Choose Level */}
      {step === 3 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Nível de Dificuldade</h2>
          <p className="text-sm text-slate-400 mb-6">Para qual nível de aluno é esse conteúdo?</p>
          <div className="grid grid-cols-3 gap-4">
            {LEVELS.map(lvl => (
              <button
                key={lvl.value}
                onClick={() => setLevel(lvl.value)}
                className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all ${
                  level === lvl.value
                    ? 'border-brand-500 bg-brand-500/10 shadow-lg shadow-brand-500/10'
                    : 'border-surface-border bg-surface-card hover:border-brand-500/50'
                }`}
              >
                <Icon name={lvl.icon} className={`text-4xl ${level === lvl.value ? 'text-brand-500' : lvl.color}`} />
                <span className={`text-sm font-bold ${level === lvl.value ? 'text-brand-500' : 'text-white'}`}>{lvl.value}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(2)} className="flex items-center gap-2 px-4 py-2.5 text-slate-400 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Icon name="arrow_back" className="text-lg" />
              Voltar
            </button>
            <button
              onClick={() => canProceedStep3 && setStep(4)}
              disabled={!canProceedStep3}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-400 text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Próximo
              <Icon name="arrow_forward" className="text-lg" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Details */}
      {step === 4 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Detalhes do Material</h2>
          <p className="text-sm text-slate-400 mb-6">Preencha as informações do conteúdo.</p>

          {/* Summary of previous choices */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedCat && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-500/10 text-brand-500 text-xs font-bold rounded-full border border-brand-500/30">
                <Icon name={selectedCat.icon} className="text-sm" />
                {selectedCat.name}
              </span>
            )}
            {selectedType && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent-blue/10 text-accent-blue text-xs font-bold rounded-full border border-accent-blue/30">
                <Icon name={selectedType.icon} className="text-sm" />
                {selectedType.label}
              </span>
            )}
            {level && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent-green/10 text-accent-green text-xs font-bold rounded-full border border-accent-green/30">
                {level}
              </span>
            )}
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Título *</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Ex: Introdução ao React Hooks"
                className="w-full px-4 py-3 rounded-lg bg-surface-card border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Descrição *</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Descreva brevemente o conteúdo deste material..."
                rows={3}
                className="w-full px-4 py-3 rounded-lg bg-surface-card border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Duração / Tamanho</label>
                <input
                  type="text"
                  value={duration}
                  onChange={e => setDuration(e.target.value)}
                  placeholder="Ex: 45 min, PDF - 30 pág"
                  className="w-full px-4 py-3 rounded-lg bg-surface-card border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  {isVideo ? 'URL do Vídeo (YouTube / Vimeo)' : 'Link do Conteúdo'}
                </label>
                <input
                  type="url"
                  value={link}
                  onChange={e => setLink(e.target.value)}
                  placeholder={isVideo ? 'https://youtube.com/watch?v=...' : 'https://...'}
                  className="w-full px-4 py-3 rounded-lg bg-surface-card border border-surface-border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-sm"
                />
              </div>
            </div>

            {/* Video Thumbnail Preview */}
            {isVideo && link && (
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Miniatura do Vídeo</label>
                {videoThumbnail ? (
                  <div className="relative w-full max-w-md rounded-xl overflow-hidden border-2 border-surface-border">
                    <img src={videoThumbnail} alt="Miniatura" className="w-full h-auto" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 bg-black/60 rounded-full flex items-center justify-center">
                        <Icon name="play_arrow" className="text-white text-3xl" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 left-2 text-[10px] bg-accent-green/90 text-black font-bold px-2 py-0.5 rounded">
                      Miniatura detectada automaticamente
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <Icon name="warning" className="text-amber-500" />
                    <span className="text-sm text-amber-400">Cole uma URL do YouTube ou Vimeo para extrair a miniatura automaticamente.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-between mt-8">
            <button onClick={() => setStep(3)} className="flex items-center gap-2 px-4 py-2.5 text-slate-400 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Icon name="arrow_back" className="text-lg" />
              Voltar
            </button>
            <button
              onClick={handleSubmit}
              disabled={!canSubmit || submitting}
              className="flex items-center gap-2 px-8 py-3 bg-accent-green hover:bg-accent-green/80 text-black rounded-lg text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-black border-t-transparent rounded-full"></div>
                  Salvando...
                </>
              ) : (
                <>
                  <Icon name="publish" className="text-lg" />
                  Publicar Material
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
