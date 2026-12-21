import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icon';
import { PLANO_PDF_URL, tituloUnidade, unidadePorSlug } from '@/lib/planoCurso';

export const metadata = { title: 'Unidade curricular — PortalDev', robots: { index: false, follow: false } };

export default async function UnidadePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = unidadePorSlug(slug);
  if (!u) notFound();

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link href="/curriculum" className="hover:text-brand-500">Plano de curso</Link>
        <Icon name="chevron_right" className="text-sm" />
        <span className="text-white">{tituloUnidade(u)}</span>
      </nav>

      <header className="space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase tracking-[0.2em]">
          {u.semestre}º semestre · {u.horas}h{u.parte ? ` · ${u.parte}` : ''}
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight">
          {u.nome}
          {u.parte && <span className="text-brand-500"> — {u.parte}</span>}
        </h1>
        <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">{u.ementa}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`${PLANO_PDF_URL}#page=${u.paginaPlano}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 bg-surface-card border border-surface-border hover:border-brand-500/50 text-white font-bold rounded-2xl transition-all"
          >
            <Icon name="picture_as_pdf" className="text-brand-500" />
            Ver no plano oficial (p. {u.paginaPlano})
          </a>
          <Link
            href={`/subject/${u.subjectId}`}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-brand-600/20"
          >
            <Icon name="folder_open" />
            Material da disciplina
          </Link>
          <Link
            href="/forum"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 bg-surface-card border border-surface-border hover:border-brand-500/50 text-white font-bold rounded-2xl transition-all"
          >
            <Icon name="forum" className="text-brand-500" />
            Tirar dúvida no fórum
          </Link>
        </div>
      </header>

      <section className="bg-surface-card border border-surface-border rounded-3xl p-8 mb-8">
        <h2 className="text-white text-xl font-bold font-display flex items-center gap-2 mb-5">
          <Icon name="auto_awesome" className="text-brand-500" />
          O que você vai aprender
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {u.topicos.map((t) => (
            <li key={t} className="flex items-start gap-3 p-4 bg-surface-dark rounded-2xl border border-surface-border">
              <Icon name="check_circle" className="text-accent-green shrink-0" />
              <span className="text-slate-300 font-medium">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-card border border-surface-border rounded-3xl p-8 mb-8">
        <h2 className="text-white text-xl font-bold font-display flex items-center gap-2 mb-2">
          <Icon name="list_alt" className="text-brand-500" />
          Capacidades do plano oficial
        </h2>
        {u.notaCapacidades && <p className="text-slate-400 text-sm leading-relaxed mb-5">{u.notaCapacidades}</p>}
        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3">Técnicas</h3>
        <ol className="space-y-2 mb-7">
          {u.tecnicas.map((c) => (
            <li key={c.numero} className="flex items-start gap-3 p-3 bg-surface-dark rounded-xl border border-surface-border">
              <span className="shrink-0 size-7 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold text-xs">
                {c.numero}
              </span>
              <span className="text-slate-300 flex-1">{c.texto}</span>
              <a
                href={`${PLANO_PDF_URL}#page=${c.pagina}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-slate-500 hover:text-brand-400 text-xs font-bold"
                title={`Plano de Curso oficial, p. ${c.pagina}`}
              >
                p. {c.pagina}
              </a>
            </li>
          ))}
        </ol>
        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3">Socioemocionais</h3>
        <ul className="flex flex-wrap gap-2">
          {u.socioemocionais.map((c) => (
            <li key={c.texto}>
              <a
                href={`${PLANO_PDF_URL}#page=${c.pagina}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-surface-dark border border-surface-border hover:border-brand-500/40 rounded-full text-slate-300 text-sm font-medium transition-all"
                title={`Plano de Curso oficial, p. ${c.pagina}`}
              >
                {c.texto}
                <span className="text-slate-500 text-xs font-bold">p. {c.pagina}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-card border border-surface-border rounded-3xl p-8 mb-8">
        <h2 className="text-white text-xl font-bold font-display flex items-center gap-2 mb-2">
          <Icon name="calendar_month" className="text-brand-500" />
          Previsão das 20 semanas
        </h2>
        {u.semanas.length > 0 ? (
          <>
            <p className="text-slate-400 text-sm mb-5">
              É a previsão do semestre: a ordem dos temas pode ajustar conforme o andamento da
              turma. As datas confirmadas ficam no <Link href="/cronograma" className="text-brand-400 font-bold hover:underline">cronograma</Link>.
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {u.semanas.map((tema, i) => (
                <li key={i} className="flex items-start gap-3 p-3 bg-surface-dark rounded-xl border border-surface-border">
                  <span className="shrink-0 text-brand-400 font-black text-xs uppercase tracking-wide pt-0.5">
                    Sem. {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-slate-300">{tema}</span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="text-slate-400 leading-relaxed">
            Mapa de semanas <strong className="text-white">em construção</strong>: esta unidade é
            do 4º semestre e a previsão semana a semana entra aqui antes de o semestre começar.
          </p>
        )}
      </section>

      <section className="border border-dashed border-surface-border rounded-3xl p-8 text-center">
        <Icon name="construction" className="text-4xl text-brand-500 mb-3" />
        <h2 className="text-white text-xl font-bold font-display mb-2">Conteúdo em desenvolvimento</h2>
        <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
          Slides e apostila desta unidade em breve por aqui. Enquanto isso, peça o material ao
          professor em sala de aula — e o que já estiver publicado aparece em{' '}
          <Link href={`/subject/${u.subjectId}`} className="text-brand-400 font-bold hover:underline">
            Material da disciplina
          </Link>.
        </p>
      </section>
    </main>
  );
}
