# PortalDev — comunidade do curso

Rede Dev (feed social), fórum de dúvidas, material, plano de curso e cronograma
para **alunos, ex-alunos e professores**. Comunidade fechada: todo cadastro
nasce pendente e o professor aprova, definindo papel e turma.

Stack com custo zero: **Next.js na Vercel (Hobby)** + **Supabase Free**
(Auth, Postgres com RLS, Storage privado para fotos da Rede Dev).

## Papéis

| Papel | Pode |
|---|---|
| Professor | Aprovar/bloquear contas, definir papel/turma, cadastrar material e cronograma, fixar e apagar qualquer conteúdo, resolver denúncias |
| Aluno | Postar na Rede Dev, perguntar/responder no fórum, ver material, plano de curso e cronograma |
| Ex-aluno | Acesso continuado com selo de ex-aluno: posta, ajuda no fórum (soluções aceitas viram reputação no perfil), vê material |

Sem mensagens privadas nesta versão. Todo post/comentário/tópico/resposta tem
botão **Denunciar**. Nada é público: sem login aprovado, nada é lido (RLS).

## Para pôr no ar (professor, uma vez)

1. Crie o projeto no [Supabase](https://supabase.com) (plano Free, região São Paulo se der).
2. No painel do Supabase, abra **SQL Editor**, cole o conteúdo inteiro de
   [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**.
   Ele é idempotente: rodar de novo não duplica nem apaga dados.
3. Em **Project Settings → API**, copie a **Project URL** e a **anon public key**.
   Nunca use a `service_role` no app — ela ignora toda a proteção.
4. Na **Vercel**, no projeto do site, em **Settings → Environment Variables**,
   adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   com esses valores e faça **Redeploy**.
5. Abra o site, **cadastre-se** com seu e-mail. Sua conta nasce pendente.
6. Volte ao **SQL Editor** do Supabase e promova sua conta a professor
   (troque pelo seu e-mail):

   ```sql
   update public.profiles
      set role = 'professor', status = 'aprovado'
    where email = 'SEU-EMAIL-AQUI';
   ```

7. Entre no site: você já é professor. Aprove os cadastros em **Painel do
   professor**, cadastre material em **Material → Novo** (link do Drive) e as
   datas em **Cronograma**.
8. No Supabase, em **Authentication → URL Configuration**, coloque a URL do
   site na Vercel como Site URL. Se quiser cadastro sem confirmação por
   e-mail, desligue "Confirm email" em Authentication → Providers → Email
   (a aprovação do professor continua valendo).

## Rodar local

```bash
cp .env.example .env.local   # cole URL + anon key
npm install
npm run dev
```

Sem as variáveis, o app mostra a tela "Portal quase pronto" em vez de quebrar.

## Custos e limites do plano gratuito

- **Supabase Free:** 500 MB de banco, 1 GB de arquivos, 5 GB de transferência/mês,
  50 mil usuários ativos/mês. **O projeto pausa após ~1 semana de baixa
  atividade** — uso em aula mantém ativo; se pausar nas férias, retome pelo painel.
- **Vercel Hobby:** 100 GB de transferência/mês; ao estourar, pausa em vez de cobrar.
- Material pesado (apostilas/slides) fica em **links do Google Drive**, fora
  dessas cotas. Foto da Rede Dev: o aluno envia até 30 MB; antes de subir, o navegador reduz
  para no máximo 1920 px no maior lado e converte para AVIF (WebP/JPEG se o
  navegador não codificar AVIF), então o arquivo guardado é bem menor e poupa
  o 1 GB de arquivos. Bucket privado, só aprovado vê. Quem já tinha o bucket
  antigo (5 MB, sem AVIF) roda uma vez `supabase/migracao-fotos-30mb-avif.sql`
  no SQL Editor.

## ⚠️ Limpeza obrigatória deste repositório

Este repo já conteve, versionados: `database.sqlite` (+ WAL/SHM),
`alunos_por_turma.txt`, planilhas em `turmas/` e a pasta `.next/`
(por isso ele tem ~176 MB). **Dados de alunos não podem ficar em repositório
público.**

1. **Volte o repositório a privado imediatamente** se ele estiver público.
2. Antes de republicar qualquer coisa, limpe o histórico inteiro
   (ex.: `git filter-repo` removendo `.next/`, `database.sqlite*`,
   `alunos_por_turma.txt`, `turmas/`) e force-push revisado — apagar só no
   commit atual não tira do histórico.
3. Considere expostos dados e senhas que estavam no banco/scripts antigos:
   troque senhas reutilizadas. As contas novas são criadas pelo Supabase Auth,
   sem senha padrão.
4. O `.gitignore` já cobre esses caminhos e `.env*.local`. Nunca commite
   `.env.local` nem a `service_role`.

## Estrutura

- `app/` — telas (Rede Dev, fórum, material, plano de curso, cronograma, admin)
- `app/actions/` — server actions sobre o Supabase (sem SQL local)
- `lib/supabase/` — clientes server/browser; `lib/auth.ts` — perfil e papéis
- `supabase/schema.sql` — tabelas, RLS, funções, seed das 12 disciplinas (1.200h)
