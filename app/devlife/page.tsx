import React from 'react';
import Link from 'next/link';
import { getDevlifePosts } from '@/app/actions/devlifeActions';
import { Icon } from '@/components/Icon';
import { formatName, formatRelativeTime } from '@/lib/formatters';

export const dynamic = 'force-dynamic';

export default async function DevLifePage() {
  const posts = await getDevlifePosts() as any[];

  return (
    <div>
      <div className="flex justify-end mb-8">
        <Link 
          href="/devlife/create"
          className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-brand-600/30 flex items-center gap-2 group"
        >
          <Icon name="add_circle" className="group-hover:rotate-90 transition-transform" /> Nova Postagem
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-surface-card border border-surface-border rounded-3xl p-16 text-center shadow-xl">
          <div className="size-20 bg-surface-dark rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="photo_camera" className="text-4xl text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Feed vazio</h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">Seja o primeiro a compartilhar o seu setup, projeto ou novidade no DevLife!</p>
          <Link href="/devlife/create" className="text-brand-500 font-bold hover:underline inline-flex items-center gap-2">
            Postar agora <Icon name="arrow_forward" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map(post => (
            <Link href={`/devlife/${post.id}`} key={post.id} className="block group">
              <div className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden hover:border-brand-500/40 transition-all shadow-xl h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-surface-dark">
                  {/* Image fallback pattern handled smoothly by object-cover */}
                  <img src={post.image_url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <div className="flex flex-col items-center text-white gap-1">
                      <Icon name="favorite" className={`text-2xl ${post.is_liked_by_me ? 'text-brand-500' : 'text-white'}`} fill={post.is_liked_by_me === 1} />
                      <span className="text-xs font-black">{post.likes_count}</span>
                    </div>
                    <div className="flex flex-col items-center text-white gap-1">
                      <Icon name="chat_bubble" className="text-2xl" fill={true} />
                      <span className="text-xs font-black">{post.comments_count}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                   <div className="flex items-center gap-2 mb-2">
                      <div className="size-5 rounded-full bg-slate-700 flex items-center justify-center text-white text-[8px] font-bold">
                        {post.author_name.charAt(0)}
                      </div>
                      <span className="text-[10px] text-white font-bold">{formatName(post.author_name)}</span>
                      <span className="text-[10px] text-slate-500 ml-auto whitespace-nowrap">{formatRelativeTime(post.created_at)}</span>
                   </div>
                   {post.caption && (
                     <p className="text-slate-400 text-[11px] line-clamp-2 mt-1">{post.caption}</p>
                   )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
