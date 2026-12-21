"use client";
import { useState } from 'react';
import { message } from 'antd';
import { Icon } from './Icon';
import { reportContent } from '@/app/actions/reportActions';

export function ReportButton({ targetType, targetId }: {
  targetType: 'post' | 'comment' | 'topic' | 'reply'; targetId: string;
}) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  if (done) return <span className="text-xs text-slate-500">Denúncia enviada ao professor.</span>;
  return (
    <button
      type="button" disabled={loading}
      aria-label="Denunciar conteúdo"
      className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-400 min-h-[44px] px-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/60"
      onClick={async () => {
        const reason = window.prompt('Por que você está denunciando? O professor vai revisar.');
        if (reason === null) return;
        setLoading(true);
        const res = await reportContent(targetType, targetId, reason);
        setLoading(false);
        if (res?.error) message.error(res.error);
        else { setDone(true); message.success('Denúncia enviada. Obrigado por cuidar da comunidade.'); }
      }}
    >
      <Icon name="flag" className="text-sm" /> Denunciar
    </button>
  );
}
