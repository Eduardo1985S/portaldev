import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icon';
import { getDevlifePostById, getDevlifeComments } from '@/app/actions/devlifeActions';
import { formatName, formatRelativeTime } from '@/lib/formatters';
import ToggleLikeButton from './ToggleLikeButton';
import CommentForm from './CommentForm';
import { RoleBadge } from '@/components/RoleBadge';
import { ReportButton } from '@/components/ReportButton';
import { getSession } from '@/lib/auth';

export default async function DevLifeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const postId = resolvedParams.id;

  const post = await getDevlifePostById(postId) as any;
  if (!post) notFound();

  const comments = await getDevlifeComments(postId) as any[];
  const session = await getSession();

  return (
    <div className="max-w-5xl mx-auto">
      <Link href="/devlife" className="text-slate-400 hover:text-white flex items-center gap-2 font-medium mb-8 w-fit transition-colors">
        <Icon name="arrow_back" /> Voltar para o feed
      </Link>
      
      <div className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[600px]">
        {/* Left Side: Image */}
        <div className="lg:w-3/5 bg-black flex items-center justify-center relative">
          {post.image_url
            ? <img src={post.image_url} alt="Foto do post" className="w-full h-full object-contain max-h-[70vh]" />
            : <div className="p-10 text-slate-200 text-xl leading-relaxed whitespace-pre-wrap">{post.caption}</div>}
        </div>

        {/* Right Side: Details */}
        <div className="lg:w-2/5 flex flex-col pt-6 max-h-[70vh]">
          <div className="px-6 pb-4 border-b border-surface-border flex items-center gap-3">
             <div className="size-10 bg-slate-700 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                {post.author_name.charAt(0)}
             </div>
             <div>
               <h3 className="text-white font-bold leading-none flex items-center gap-2 flex-wrap">{formatName(post.author_name)} <RoleBadge role={post.author_role} turma={post.author_turma} /></h3>
               <span className="text-slate-500 text-xs">{formatRelativeTime(post.created_at)}</span>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
            {post.caption && (
               <div className="flex gap-3 mb-8">
                 <div className="size-8 shrink-0 bg-slate-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {post.author_name.charAt(0)}
                 </div>
                 <p className="text-slate-300 text-sm whitespace-pre-wrap"><strong className="text-white">{formatName(post.author_name)}</strong> {post.caption}</p>
               </div>
            )}

            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                   <div className="size-8 shrink-0 bg-slate-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {comment.author_name.charAt(0)}
                   </div>
                   <div>
                     <p className="text-slate-300 text-sm whitespace-pre-wrap">
                       <strong className="text-white pr-2">{formatName(comment.author_name)}</strong>
                       {comment.content}
                     </p>
                     <span className="text-slate-500 text-[10px] font-bold mt-1 inline-block uppercase">
                       {formatRelativeTime(comment.created_at)}
                     </span>
                   </div>
                </div>
              ))}
            </div>
            {comments.length === 0 && (
              <p className="text-slate-500 text-sm text-center italic mt-10">Nenhum comentário ainda. Seja o primeiro!</p>
            )}
          </div>

          <div className="p-6 border-t border-surface-border bg-surface-dark/50">
            <div className="flex items-center justify-between">
              <ToggleLikeButton postId={postId} isLiked={post.is_liked_by_me} likesCount={post.likes_count} />
              {session?.user?.id !== post.author_id && <ReportButton targetType="post" targetId={postId} />}
            </div>
            <CommentForm postId={postId} />
          </div>
        </div>
      </div>
    </div>
  );
}
