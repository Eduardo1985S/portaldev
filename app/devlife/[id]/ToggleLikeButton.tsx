"use client";

import React, { useTransition } from 'react';
import { Icon } from '@/components/Icon';
import { toggleDevlifeLike } from '@/app/actions/devlifeActions';
import { message } from 'antd';

export default function ToggleLikeButton({ postId, isLiked, likesCount }: { postId: number, isLiked: boolean, likesCount: number }) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      try {
        await toggleDevlifeLike(postId);
      } catch (err: any) {
        message.error(err.message || "Erro ao curtir");
      }
    });
  };

  return (
    <button 
      onClick={handleToggle}
      disabled={isPending}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
        isLiked 
          ? 'bg-brand-500/20 border-brand-500/50 text-brand-500 hover:bg-brand-500/30' 
          : 'bg-surface-dark border-surface-border text-slate-400 hover:border-slate-500'
      }`}
    >
      <Icon name="favorite" fill={isLiked} className={isLiked || isPending ? 'animate-pulse' : ''} />
      <span className="font-bold">{likesCount}</span>
    </button>
  );
}
