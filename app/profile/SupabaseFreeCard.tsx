import { createClient } from '@/lib/supabase/server';
import { formatBytes } from '@/lib/format';

/**
 * Resumo do Supabase Free para o professor.
 * Limites do plano são os conhecidos/documentados; o uso atual de banco e
 * transferência NÃO é legível sem service_role/painel, então não é inventado.
 * O que dá para medir com a sessão do professor: fotos no bucket 'devlife'
 * (listagem permitida para aprovado), somando o tamanho dos objetos.
 */
export default async function SupabaseFreeCard() {
  let photoCount: number | null = null;
  let photoBytes: number | null = null;
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data: folders } = await supabase.storage.from('devlife').list('', { limit: 1000 });
      let count = 0;
      let bytes = 0;
      for (const folder of folders || []) {
        if (folder.id) {
          // Arquivo solto na raiz do bucket.
          count += 1;
          bytes += Number((folder.metadata as any)?.size || 0);
          continue;
        }
        const { data: files } = await supabase.storage
          .from('devlife')
          .list(folder.name, { limit: 1000 });
        for (const f of files || []) {
          count += 1;
          bytes += Number((f.metadata as any)?.size || 0);
        }
      }
      photoCount = count;
      photoBytes = bytes;
    }
  } catch {
    photoCount = null;
    photoBytes = null;
  }

  const storageLimit = 1024 * 1024 * 1024; // 1 GB de arquivos (Free)
  const pct = photoBytes !== null ? Math.min(100, (photoBytes / storageLimit) * 100) : null;

  return (
    <section className="bg-surface-card border border-surface-border rounded-2xl p-6 mt-8 space-y-4">
      <h3 className="text-lg font-bold text-white">Supabase Free — uso e limites</h3>
      <ul className="text-sm text-slate-300 space-y-2">
        <li>
          <strong className="text-white">Fotos da Rede Dev:</strong>{' '}
          {photoCount !== null && photoBytes !== null ? (
            <>
              {photoCount} foto(s), {formatBytes(photoBytes)} de 1 GB de arquivos
              {pct !== null ? ` (${pct.toFixed(2).replace('.', ',')}%)` : ''}. Cada foto
              enviada (até 30 MB) é reduzida no navegador para no máximo 1920 px e
              convertida para AVIF antes de subir, para poupar esse espaço.
            </>
          ) : (
            'não consegui medir agora; veja no painel do Supabase (Storage).'
          )}
        </li>
        <li><strong className="text-white">Banco de dados:</strong> limite de 500 MB no Free. O uso atual só aparece no painel do Supabase (não é legível pelo portal sem chave administrativa, que não usamos).</li>
        <li><strong className="text-white">Transferência:</strong> 5 GB/mês no Free; uso atual também só no painel.</li>
        <li><strong className="text-white">Pausa por inatividade:</strong> o projeto Free pausa após cerca de 1 semana de baixa atividade; uso em aula mantém ativo e, se pausar nas férias, retome pelo painel.</li>
        <li><strong className="text-white">Usuários ativos:</strong> 50 mil/mês no Free, folga grande para a turma.</li>
      </ul>
    </section>
  );
}
