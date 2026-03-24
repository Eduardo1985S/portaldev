"use client";

import React, { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from '../../../components/Icon';
import { MOCK_RESOURCES, RESOURCE_CATEGORIES } from '../../../constants';
import { getResourceById } from '../../actions/resourceActions';

function getCategoryName(categoryId: string) {
  const cat = RESOURCE_CATEGORIES.find(c => c.id === categoryId);
  return cat?.name || categoryId;
}

function getCategoryIcon(categoryId: string) {
  const cat = RESOURCE_CATEGORIES.find(c => c.id === categoryId);
  return cat?.icon || 'folder';
}

function getTypeIcon(type: string) {
  switch (type) {
    case 'Video': return 'play_circle';
    case 'Material': return 'menu_book';
    case 'Lab': return 'science';
    case 'Slide': return 'slideshow';
    case 'Link': return 'link';
    default: return 'description';
  }
}

function getEmbedUrl(link: string): string | null {
  if (!link) return null;
  // YouTube
  const ytMatch = link.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  if (ytMatch) return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`;
  // Vimeo
  const vimeoMatch = link.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

export default function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [resource, setResource] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    async function loadResource() {
      if (id.startsWith('db-')) {
        const dbId = id.replace('db-', '');
        const res = await getResourceById(dbId);
        if (res) {
          setResource(res);
        }
      } else {
        const mock = MOCK_RESOURCES.find(r => r.id === id);
        if (mock) {
          setResource(mock);
        }
      }
      setLoading(false);
    }
    loadResource();
  }, [id]);

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
        </div>
      </main>
    );
  }

  if (!resource) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-20">
          <Icon name="search_off" className="text-6xl text-slate-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Recurso não encontrado</h2>
          <p className="text-slate-400 mb-6">O material que você procura não existe ou foi removido.</p>
          <Link href="/resources" className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-2 px-6 rounded-xl transition-all">
            Voltar aos Recursos
          </Link>
        </div>
      </main>
    );
  }

  const isVideo = resource.type === 'Video';
  const hasLink = resource.link && resource.link.trim() !== '';
  const hasThumbnail = resource.thumbnail && resource.thumbnail.trim() !== '';
  const embedUrl = hasLink ? getEmbedUrl(resource.link) : null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-brand-500">Início</Link>
        <Icon name="chevron_right" className="text-sm" />
        <Link href="/resources" className="hover:text-brand-500">Recursos</Link>
        <Icon name="chevron_right" className="text-sm" />
        <span className="text-white">{resource.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-display">
                {resource.title}
              </h1>
              {resource.fromDb && (
                <span className="bg-brand-500/10 text-brand-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-brand-500/20">Novo</span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-surface-border">
                <Icon name="signal_cellular_alt" className="text-brand-500 text-lg" />
                <span className="text-sm font-medium text-slate-300">{resource.level}</span>
              </div>
              <div className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-surface-border">
                <Icon name={getTypeIcon(resource.type)} className="text-brand-500 text-lg" />
                <span className="text-sm font-medium text-slate-300">{resource.type}</span>
              </div>
              {resource.duration && (
                <div className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-surface-border">
                  <Icon name="schedule" className="text-brand-500 text-lg" />
                  <span className="text-sm font-medium text-slate-300">{resource.duration}</span>
                </div>
              )}
              <div className="flex items-center gap-2 bg-surface-card px-3 py-1.5 rounded-lg border border-surface-border">
                <Icon name={getCategoryIcon(resource.category)} className="text-brand-500 text-lg" />
                <span className="text-sm font-medium text-slate-300">{getCategoryName(resource.category)}</span>
              </div>
            </div>
          </div>

          {/* Thumbnail / Video player */}
          {isVideo && playing && embedUrl ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl">
              <iframe
                src={`${embedUrl}?autoplay=1`}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={resource.title}
              />
            </div>
          ) : hasThumbnail ? (
            <div
              className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 group shadow-2xl ${isVideo && embedUrl ? 'cursor-pointer' : ''}`}
              onClick={() => { if (isVideo && embedUrl) setPlaying(true); }}
            >
              <img src={resource.thumbnail} className="absolute inset-0 w-full h-full object-cover" alt={resource.title} />
              {isVideo && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand-600/40 group-hover:scale-110 transition-transform">
                    <Icon name="play_arrow" className="text-4xl" fill={true} />
                  </div>
                </div>
              )}
            </div>
          ) : isVideo && embedUrl ? (
            <div
              className="relative aspect-video w-full overflow-hidden rounded-2xl bg-surface-card border border-surface-border cursor-pointer group"
              onClick={() => setPlaying(true)}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand-600/40 group-hover:scale-110 transition-transform">
                  <Icon name="play_arrow" className="text-4xl" fill={true} />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-surface-card border border-surface-border flex items-center justify-center">
              <div className="text-center">
                <Icon name={getCategoryIcon(resource.category)} className="text-7xl text-brand-500/30 mb-2" />
                <p className="text-slate-500 text-sm">{getCategoryName(resource.category)}</p>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-6">
            <div className="border-b border-surface-border flex gap-8">
              <button className="pb-4 border-b-2 border-brand-500 text-brand-500 font-bold">Sobre</button>
            </div>
            <div className="text-slate-400 leading-relaxed space-y-4">
              <p className="text-lg">{resource.description}</p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 space-y-6">
            <div className="bg-surface-card border border-surface-border p-6 rounded-2xl shadow-2xl">
              <div className="space-y-3">
                {hasLink ? (
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-600/20"
                  >
                    <Icon name={isVideo ? 'play_circle' : 'open_in_new'} />
                    {isVideo ? 'Assistir Vídeo' : 'Acessar Material'}
                  </a>
                ) : (
                  <button className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-600/20">
                    <Icon name="school" />
                    Começar a Aprender
                  </button>
                )}
              </div>
              <div className="mt-8 space-y-4 text-sm border-t border-surface-border pt-6">
                <div className="flex items-center justify-between text-slate-400">
                  <div className="flex items-center gap-2">
                    <Icon name={getCategoryIcon(resource.category)} className="text-lg" />
                    <span>Matéria</span>
                  </div>
                  <span className="font-bold text-white">{getCategoryName(resource.category)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <div className="flex items-center gap-2">
                    <Icon name={getTypeIcon(resource.type)} className="text-lg" />
                    <span>Tipo</span>
                  </div>
                  <span className="font-bold text-white">{resource.type}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <div className="flex items-center gap-2">
                    <Icon name="signal_cellular_alt" className="text-lg" />
                    <span>Nível</span>
                  </div>
                  <span className="font-bold text-white">{resource.level}</span>
                </div>
                {resource.duration && (
                  <div className="flex items-center justify-between text-slate-400">
                    <div className="flex items-center gap-2">
                      <Icon name="schedule" className="text-lg" />
                      <span>Duração</span>
                    </div>
                    <span className="font-bold text-white">{resource.duration}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-surface-card border border-surface-border p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Autor</h4>
              <div className="flex items-center gap-4">
                <img src={resource.author.avatar} className="size-14 rounded-full border-2 border-surface-border" alt="" />
                <div>
                  <h5 className="font-bold text-lg text-white font-display">{resource.author.name}</h5>
                  <p className="text-sm text-slate-500">{resource.author.role}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
