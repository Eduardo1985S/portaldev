"use client";

import React, { useEffect } from 'react';

/** Tela de erro do portal. O caso mais comum é a aba aberta durante uma
 *  publicação nova: o navegador tenta usar arquivos/ações do deploy antigo
 *  ("Failed to find Server Action ... older or newer deployment") e o Next
 *  mostra tela branca. Aqui a gente recarrega uma vez sozinho para pegar a
 *  versão nova; se repetir, mostra botão para recarregar na mão. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    const msg = error?.message || '';
    const deployAntigo =
      msg.includes('Server Action') ||
      msg.includes('older or newer deployment') ||
      msg.includes('ChunkLoadError') ||
      msg.includes('Loading chunk');
    if (!deployAntigo) return;
    try {
      const chave = 'portaldev-reload-deploy';
      const ultimo = Number(sessionStorage.getItem(chave) || 0);
      if (Date.now() - ultimo > 60_000) {
        sessionStorage.setItem(chave, String(Date.now()));
        window.location.reload();
      }
    } catch {
      window.location.reload();
    }
  }, [error]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">D</div>
        <h1 className="text-2xl font-display font-bold text-white mb-3">Algo travou por aqui</h1>
        <p className="text-slate-400 leading-relaxed mb-8">
          Pode ser uma atualização do portal enquanto sua aba estava aberta.
          Recarregue a página para pegar a versão nova — seu login continua valendo.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="min-h-[44px] px-6 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all"
          >
            Recarregar a página
          </button>
          <button
            onClick={() => reset()}
            className="min-h-[44px] px-6 rounded-xl border border-surface-border text-slate-300 font-bold hover:bg-surface-hover transition-all"
          >
            Tentar de novo
          </button>
        </div>
      </div>
    </main>
  );
}
