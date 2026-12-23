-- ============================================================================
-- PortalDev — schema Supabase (comunidade fechada: alunos + ex-alunos + prof.)
-- ============================================================================
-- COMO USAR
--   1. Crie o projeto no Supabase (plano free) e cole este arquivo inteiro no
--      SQL Editor. Ele é IDEMPOTENTE: pode rodar 2x (ou mais) sem erro e sem
--      duplicar dados (seed das matérias usa ON CONFLICT DO UPDATE).
--   2. No app Next.js use apenas NEXT_PUBLIC_SUPABASE_URL + anon key.
--      A anon key é pública por design: quem protege os dados é o RLS abaixo.
--      NUNCA coloque a service_role key no app/repo (ela ignora o RLS).
--   3. Cadastro: signUp com options.data = { nome: '...', turma: '1TDS1' }.
--      Um trigger em auth.users cria o profile como aluno/pendente.
--   4. PRIMEIRO PROFESSOR (bootstrap): cadastre-se pelo app e rode no SQL
--      Editor (que executa como postgres e por isso passa pela proteção):
--        update public.profiles
--           set role = 'professor', status = 'aprovado'
--         where email = 'SEU-EMAIL-AQUI';
--      Depois disso, aprovar/bloquear/promover é feito pelo próprio app
--      logado como professor (RLS + trigger de proteção cuidam do resto).
--
-- MODELO DE ACESSO (RLS ligada em TODAS as tabelas, nada para anon)
--   * anon (sem login): não lê nem escreve nada.
--   * pendente/bloqueado: só lê/edita o próprio profile (campos seguros).
--   * aprovado (aluno/ex_aluno/professor): lê conteúdo da comunidade, posta,
--     comenta, curte, abre tópico/responde e denuncia como si mesmo;
--     edita/apaga só o que é dele. E-mail dos outros NÃO é exposto:
--     a tabela profiles só é legível pelo dono e pelo professor; os demais
--     veem a view public_profiles (sem e-mail/status).
--   * professor (aprovado): aprova/bloqueia/define papel e turma, cadastra
--     material e cronograma, fixa posts/tópicos e apaga conteúdo alheio.
--   * Ninguém muda o próprio role/status/turma (trigger), nem fixa o próprio
--     post, nem se marca como solução: solução só via RPC mark_solution()
--     (autor do tópico ou professor) e views só via increment_topic_views().
--
-- STORAGE (bucket 'devlife', PRIVADO)
--   Comunidade fechada com adolescentes => bucket privado, limite de 5 MB e
--   só imagens (AVIF/WebP/JPEG/PNG/GIF, até 30 MB). Leitura só para aprovado;
--   upload só na pasta do próprio uid
--   (caminho: '<uid>/<arquivo>'); apagar/editar só o dono ou o professor.
--   Como é privado, guarde em devlife_posts.image_url o CAMINHO do objeto
--   (não uma URL pública) e gere signed URL na exibição
--   (supabase.storage.from('devlife').createSignedUrl(path, 3600)).
--   O bloco de storage só executa se o schema storage existir (Supabase);
--   num Postgres puro ele é pulado sem erro.
-- ============================================================================

-- Sem extensões: gen_random_uuid() é nativo do Postgres 13+ (Supabase: 15+).

-- ----------------------------------------------------------------------------
-- Tabelas
-- ----------------------------------------------------------------------------

create table if not exists public.profiles (
  id             uuid primary key references auth.users (id) on delete cascade,
  nome           text not null default '' check (char_length(nome) <= 120),
  email          text,
  role           text not null default 'aluno'
                   check (role in ('professor', 'aluno', 'ex_aluno')),
  -- O que a pessoa escolheu no cadastro ("Eu sou"); só referência para o
  -- professor corrigir na aprovação. O tipo final é role.
  tipo_pretendido text
                   check (tipo_pretendido in ('professor', 'aluno', 'ex_aluno')),
  status         text not null default 'pendente'
                   check (status in ('pendente', 'aprovado', 'bloqueado')),
  turma          text check (turma is null or char_length(turma) <= 30),
  semestre_atual int  check (semestre_atual is null or semestre_atual between 1 and 4),
  ano_formatura  int  check (ano_formatura is null or ano_formatura between 2000 and 2100),
  github         text check (github is null or char_length(github) <= 200),
  linkedin       text check (linkedin is null or char_length(linkedin) <= 200),
  bio            text check (bio is null or char_length(bio) <= 500),
  avatar_url     text check (avatar_url is null or char_length(avatar_url) <= 1000),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- Banco já existente (schema rodado antes desta coluna):
alter table public.profiles
  add column if not exists tipo_pretendido text
  check (tipo_pretendido in ('professor', 'aluno', 'ex_aluno'));

create table if not exists public.subjects (
  id              text primary key check (id ~ '^[a-z0-9-]+$'),
  nome            text not null,
  modulo          text not null,
  semestre_inicio int  not null check (semestre_inicio between 1 and 4),
  semestre_fim    int  not null check (semestre_fim between 1 and 4),
  horas_total     int  not null check (horas_total > 0),
  descricao       text not null default '',
  syllabus        text[] not null default '{}',
  ordem           int  not null default 0,
  check (semestre_fim >= semestre_inicio)
);

create table if not exists public.materials (
  id         uuid primary key default gen_random_uuid(),
  subject_id text not null references public.subjects (id) on delete restrict,
  titulo     text not null check (char_length(titulo) between 1 and 200),
  descricao  text not null default '' check (char_length(descricao) <= 2000),
  tipo       text not null check (tipo in ('apostila', 'slides', 'video', 'link', 'lab')),
  url        text not null check (char_length(url) between 1 and 2000),
  semestre   int  check (semestre is null or semestre between 1 and 4),
  semana     int  check (semana is null or semana between 1 and 30),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schedule_items (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null check (char_length(titulo) between 1 and 200),
  descricao   text not null default '' check (char_length(descricao) <= 2000),
  subject_id  text references public.subjects (id) on delete set null,
  turma       text check (turma is null or char_length(turma) <= 30), -- null = todas
  data_inicio date not null,
  data_fim    date not null,
  tipo        text not null check (tipo in ('aula', 'entrega', 'prova', 'evento')),
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (data_fim >= data_inicio)
);

create table if not exists public.devlife_posts (
  id         uuid primary key default gen_random_uuid(),
  author_id  uuid not null references public.profiles (id) on delete cascade,
  caption    text not null default '' check (char_length(caption) <= 2200),
  image_url  text check (image_url is null or char_length(image_url) <= 2000),
  pinned     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (char_length(caption) > 0 or image_url is not null)
);

create table if not exists public.devlife_likes (
  post_id    uuid not null references public.devlife_posts (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.devlife_comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.devlife_posts (id) on delete cascade,
  author_id  uuid not null references public.profiles (id) on delete cascade,
  content    text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.forum_topics (
  id                uuid primary key default gen_random_uuid(),
  author_id         uuid not null references public.profiles (id) on delete cascade,
  subject_id        text references public.subjects (id) on delete set null,
  category          text not null default 'geral' check (char_length(category) between 1 and 60),
  title             text not null check (char_length(title) between 3 and 200),
  content           text not null check (char_length(content) between 1 and 10000),
  tags              text not null default '' check (char_length(tags) <= 300),
  is_resolved       boolean not null default false,
  solution_reply_id uuid, -- FK adicionada abaixo (referência circular)
  pinned            boolean not null default false,
  views             int not null default 0 check (views >= 0),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create table if not exists public.forum_replies (
  id          uuid primary key default gen_random_uuid(),
  topic_id    uuid not null references public.forum_topics (id) on delete cascade,
  author_id   uuid not null references public.profiles (id) on delete cascade,
  content     text not null check (char_length(content) between 1 and 10000),
  is_solution boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- FK circular forum_topics.solution_reply_id -> forum_replies.id (idempotente)
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'forum_topics_solution_reply_fk'
      and conrelid = 'public.forum_topics'::regclass
  ) then
    alter table public.forum_topics
      add constraint forum_topics_solution_reply_fk
      foreign key (solution_reply_id)
      references public.forum_replies (id) on delete set null;
  end if;
end $$;

create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles (id) on delete set null,
  target_type text not null check (target_type in ('post', 'comment', 'topic', 'reply')),
  target_id   uuid not null,
  reason      text not null check (char_length(reason) between 1 and 1000),
  status      text not null default 'aberta' check (status in ('aberta', 'resolvida')),
  created_at  timestamptz not null default now(),
  resolved_by uuid references public.profiles (id) on delete set null,
  resolved_at timestamptz
);

-- ----------------------------------------------------------------------------
-- Índices (FKs + listagens por data)
-- ----------------------------------------------------------------------------
create index if not exists profiles_status_idx        on public.profiles (status, created_at desc);
create index if not exists profiles_role_idx          on public.profiles (role);
create index if not exists subjects_ordem_idx         on public.subjects (ordem);
create index if not exists materials_subject_idx      on public.materials (subject_id, created_at desc);
create index if not exists materials_created_by_idx   on public.materials (created_by);
create index if not exists materials_created_at_idx   on public.materials (created_at desc);
create index if not exists schedule_subject_idx       on public.schedule_items (subject_id);
create index if not exists schedule_turma_data_idx    on public.schedule_items (turma, data_inicio);
create index if not exists schedule_created_by_idx    on public.schedule_items (created_by);
create index if not exists devlife_posts_author_idx   on public.devlife_posts (author_id, created_at desc);
create index if not exists devlife_posts_feed_idx     on public.devlife_posts (pinned desc, created_at desc);
create index if not exists devlife_likes_user_idx     on public.devlife_likes (user_id);
create index if not exists devlife_comments_post_idx  on public.devlife_comments (post_id, created_at);
create index if not exists devlife_comments_author_idx on public.devlife_comments (author_id);
create index if not exists forum_topics_author_idx    on public.forum_topics (author_id, created_at desc);
create index if not exists forum_topics_subject_idx   on public.forum_topics (subject_id, created_at desc);
create index if not exists forum_topics_feed_idx      on public.forum_topics (pinned desc, created_at desc);
create index if not exists forum_topics_solution_idx  on public.forum_topics (solution_reply_id);
create index if not exists forum_replies_topic_idx    on public.forum_replies (topic_id, created_at);
create index if not exists forum_replies_author_idx   on public.forum_replies (author_id);
create index if not exists forum_replies_solution_idx on public.forum_replies (author_id) where is_solution;
create index if not exists reports_status_idx         on public.reports (status, created_at desc);
create index if not exists reports_reporter_idx       on public.reports (reporter_id);
create index if not exists reports_target_idx         on public.reports (target_type, target_id);

-- ----------------------------------------------------------------------------
-- Funções helper (security definer: leem profiles sem recursão de RLS)
-- ----------------------------------------------------------------------------
create or replace function public.current_role()
returns text
language sql stable security definer set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_approved()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and status = 'aprovado'
  )
$$;

create or replace function public.is_professor()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'professor' and status = 'aprovado'
  )
$$;

-- updated_at automático
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
drop trigger if exists materials_set_updated_at on public.materials;
create trigger materials_set_updated_at before update on public.materials
  for each row execute function public.set_updated_at();
drop trigger if exists schedule_items_set_updated_at on public.schedule_items;
create trigger schedule_items_set_updated_at before update on public.schedule_items
  for each row execute function public.set_updated_at();
drop trigger if exists devlife_posts_set_updated_at on public.devlife_posts;
create trigger devlife_posts_set_updated_at before update on public.devlife_posts
  for each row execute function public.set_updated_at();
drop trigger if exists devlife_comments_set_updated_at on public.devlife_comments;
create trigger devlife_comments_set_updated_at before update on public.devlife_comments
  for each row execute function public.set_updated_at();
drop trigger if exists forum_topics_set_updated_at on public.forum_topics;
create trigger forum_topics_set_updated_at before update on public.forum_topics
  for each row execute function public.set_updated_at();
drop trigger if exists forum_replies_set_updated_at on public.forum_replies;
create trigger forum_replies_set_updated_at before update on public.forum_replies
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Proteção de campos sensíveis (o RLS sozinho não compara OLD x NEW)
-- Chamadas internas (SQL Editor/postgres, service_role e RPCs security
-- definer, onde current_user é o dono da função) passam; requisições do app
-- rodam como 'authenticated'/'anon' e são barradas.
-- ----------------------------------------------------------------------------

-- profiles: só professor muda role/status/turma/email de alguém;
-- ninguém (nem professor) muda o próprio role/status pelo app.
create or replace function public.guard_profile_fields()
returns trigger
language plpgsql set search_path = public
as $$
begin
  if current_user not in ('authenticated', 'anon') then
    return new; -- SQL Editor / service_role / RPC interna
  end if;
  if new.id is distinct from old.id then
    raise exception 'id do profile não pode ser alterado';
  end if;
  if auth.uid() = old.id
     and (new.role is distinct from old.role
          or new.status is distinct from old.status) then
    raise exception 'você não pode alterar o próprio papel/status';
  end if;
  if not public.is_professor()
     and (new.role   is distinct from old.role
          or new.status is distinct from old.status
          or new.turma  is distinct from old.turma
          or new.email  is distinct from old.email) then
    raise exception 'apenas professor pode definir papel, status, turma ou e-mail';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_guard_fields on public.profiles;
create trigger profiles_guard_fields before update on public.profiles
  for each row execute function public.guard_profile_fields();

-- devlife_posts: só professor fixa/desfixa.
create or replace function public.guard_post_pinned()
returns trigger
language plpgsql set search_path = public
as $$
begin
  if current_user in ('authenticated', 'anon')
     and new.pinned is distinct from old.pinned
     and not public.is_professor() then
    raise exception 'apenas professor pode fixar posts';
  end if;
  return new;
end;
$$;

drop trigger if exists devlife_posts_guard_pinned on public.devlife_posts;
create trigger devlife_posts_guard_pinned before update on public.devlife_posts
  for each row execute function public.guard_post_pinned();

-- forum_topics: pinned/views/is_resolved/solution_reply_id só via professor
-- ou RPC (mark_solution / increment_topic_views).
create or replace function public.guard_topic_fields()
returns trigger
language plpgsql set search_path = public
as $$
begin
  if current_user in ('authenticated', 'anon')
     and not public.is_professor()
     and (new.pinned            is distinct from old.pinned
          or new.views          is distinct from old.views
          or new.is_resolved    is distinct from old.is_resolved
          or new.solution_reply_id is distinct from old.solution_reply_id) then
    raise exception 'campo protegido do tópico (use mark_solution/increment_topic_views)';
  end if;
  return new;
end;
$$;

drop trigger if exists forum_topics_guard_fields on public.forum_topics;
create trigger forum_topics_guard_fields before update on public.forum_topics
  for each row execute function public.guard_topic_fields();

-- forum_replies: is_solution só via professor ou RPC mark_solution.
create or replace function public.guard_reply_solution()
returns trigger
language plpgsql set search_path = public
as $$
begin
  if current_user in ('authenticated', 'anon')
     and new.is_solution is distinct from old.is_solution
     and not public.is_professor() then
    raise exception 'apenas o autor do tópico ou professor marca solução (use mark_solution)';
  end if;
  return new;
end;
$$;

drop trigger if exists forum_replies_guard_solution on public.forum_replies;
create trigger forum_replies_guard_solution before update on public.forum_replies
  for each row execute function public.guard_reply_solution();

-- reports: ao resolver, carimba resolved_at/resolved_by se vierem vazios.
create or replace function public.stamp_report_resolution()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'resolvida' and old.status is distinct from 'resolvida' then
    new.resolved_at := coalesce(new.resolved_at, now());
    new.resolved_by := coalesce(new.resolved_by, auth.uid());
  end if;
  if new.status = 'aberta' then
    new.resolved_at := null;
    new.resolved_by := null;
  end if;
  return new;
end;
$$;

drop trigger if exists reports_stamp_resolution on public.reports;
create trigger reports_stamp_resolution before update on public.reports
  for each row execute function public.stamp_report_resolution();

-- ----------------------------------------------------------------------------
-- Novo usuário no Auth -> profile pendente (nome/turma de raw_user_meta_data)
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, nome, email, turma, tipo_pretendido)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nome',
             new.raw_user_meta_data ->> 'name', ''),
    new.email,
    nullif(new.raw_user_meta_data ->> 'turma', ''),
    case
      when new.raw_user_meta_data ->> 'tipo_pretendido'
           in ('professor', 'aluno', 'ex_aluno')
      then new.raw_user_meta_data ->> 'tipo_pretendido'
      else 'aluno'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- RPCs
-- ----------------------------------------------------------------------------

-- Marca uma resposta como solução (autor do tópico ou professor), atômico:
-- desmarca a solução anterior do tópico e atualiza tópico + resposta juntos.
create or replace function public.mark_solution(p_reply_id uuid)
returns void
language plpgsql security definer set search_path = public
as $$
declare
  v_topic_id  uuid;
  v_author_id uuid;
begin
  if not public.is_approved() then
    raise exception 'apenas membros aprovados podem marcar solução';
  end if;

  select r.topic_id, t.author_id
    into v_topic_id, v_author_id
    from public.forum_replies r
    join public.forum_topics t on t.id = r.topic_id
   where r.id = p_reply_id;

  if v_topic_id is null then
    raise exception 'resposta não encontrada';
  end if;
  if auth.uid() is distinct from v_author_id and not public.is_professor() then
    raise exception 'apenas o autor do tópico ou professor pode marcar a solução';
  end if;

  update public.forum_replies
     set is_solution = false
   where topic_id = v_topic_id and is_solution and id <> p_reply_id;

  update public.forum_replies
     set is_solution = true
   where id = p_reply_id;

  update public.forum_topics
     set is_resolved = true, solution_reply_id = p_reply_id
   where id = v_topic_id;
end;
$$;

-- Incrementa views do tópico (aprovado não edita views direto: ver guard).
create or replace function public.increment_topic_views(p_topic_id uuid)
returns int
language plpgsql security definer set search_path = public
as $$
declare
  v_views int;
begin
  if not public.is_approved() then
    raise exception 'apenas membros aprovados podem ver tópicos';
  end if;
  update public.forum_topics
     set views = views + 1
   where id = p_topic_id
  returning views into v_views;
  if v_views is null then
    raise exception 'tópico não encontrado';
  end if;
  return v_views;
end;
$$;

-- ----------------------------------------------------------------------------
-- Views públicas (sem e-mail/status) — só para quem está aprovado
-- ----------------------------------------------------------------------------
create or replace view public.public_profiles as
select id, nome, role, turma, semestre_atual, ano_formatura,
       github, linkedin, bio, avatar_url, created_at
  from public.profiles
 where status = 'aprovado'
   and public.is_approved();

-- Reputação: soluções aceitas por membro aprovado (inclui quem tem 0).
create or replace view public.user_reputation as
select p.id as user_id,
       p.nome,
       p.role,
       count(r.id)::int as solutions_count
  from public.profiles p
  left join public.forum_replies r
         on r.author_id = p.id and r.is_solution
 where p.status = 'aprovado'
   and public.is_approved()
 group by p.id, p.nome, p.role;

-- ----------------------------------------------------------------------------
-- RLS: ligada em todas as tabelas; nenhuma policy para anon
-- ----------------------------------------------------------------------------
alter table public.profiles         enable row level security;
alter table public.subjects         enable row level security;
alter table public.materials        enable row level security;
alter table public.schedule_items   enable row level security;
alter table public.devlife_posts    enable row level security;
alter table public.devlife_likes    enable row level security;
alter table public.devlife_comments enable row level security;
alter table public.forum_topics     enable row level security;
alter table public.forum_replies    enable row level security;
alter table public.reports          enable row level security;

-- profiles: dono e professor leem a linha completa (com e-mail);
-- os demais membros usam public_profiles.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_professor());

-- Insert direto só como si mesmo, aluno e pendente (o caminho normal é o
-- trigger em auth.users; isto é rede de segurança, não autopromoção).
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles
  for insert to authenticated
  with check (id = auth.uid() and role = 'aluno' and status = 'pendente');

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles
  for update to authenticated
  using (id = auth.uid() or public.is_professor())
  with check (id = auth.uid() or public.is_professor());

drop policy if exists profiles_delete on public.profiles;
create policy profiles_delete on public.profiles
  for delete to authenticated
  using (public.is_professor() and id <> auth.uid());

-- subjects / materials / schedule_items: aprovado lê, professor escreve.
drop policy if exists subjects_select on public.subjects;
create policy subjects_select on public.subjects
  for select to authenticated using (public.is_approved());
drop policy if exists subjects_insert on public.subjects;
create policy subjects_insert on public.subjects
  for insert to authenticated with check (public.is_professor());
drop policy if exists subjects_update on public.subjects;
create policy subjects_update on public.subjects
  for update to authenticated
  using (public.is_professor()) with check (public.is_professor());
drop policy if exists subjects_delete on public.subjects;
create policy subjects_delete on public.subjects
  for delete to authenticated using (public.is_professor());

drop policy if exists materials_select on public.materials;
create policy materials_select on public.materials
  for select to authenticated using (public.is_approved());
drop policy if exists materials_insert on public.materials;
create policy materials_insert on public.materials
  for insert to authenticated
  with check (public.is_professor() and created_by = auth.uid());
drop policy if exists materials_update on public.materials;
create policy materials_update on public.materials
  for update to authenticated
  using (public.is_professor()) with check (public.is_professor());
drop policy if exists materials_delete on public.materials;
create policy materials_delete on public.materials
  for delete to authenticated using (public.is_professor());

drop policy if exists schedule_items_select on public.schedule_items;
create policy schedule_items_select on public.schedule_items
  for select to authenticated using (public.is_approved());
drop policy if exists schedule_items_insert on public.schedule_items;
create policy schedule_items_insert on public.schedule_items
  for insert to authenticated
  with check (public.is_professor() and created_by = auth.uid());
drop policy if exists schedule_items_update on public.schedule_items;
create policy schedule_items_update on public.schedule_items
  for update to authenticated
  using (public.is_professor()) with check (public.is_professor());
drop policy if exists schedule_items_delete on public.schedule_items;
create policy schedule_items_delete on public.schedule_items
  for delete to authenticated using (public.is_professor());

-- devlife_posts
drop policy if exists devlife_posts_select on public.devlife_posts;
create policy devlife_posts_select on public.devlife_posts
  for select to authenticated using (public.is_approved());
drop policy if exists devlife_posts_insert on public.devlife_posts;
create policy devlife_posts_insert on public.devlife_posts
  for insert to authenticated
  with check (public.is_approved() and author_id = auth.uid()
              and (not pinned or public.is_professor()));
drop policy if exists devlife_posts_update on public.devlife_posts;
create policy devlife_posts_update on public.devlife_posts
  for update to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()))
  with check (public.is_professor() or (public.is_approved() and author_id = auth.uid()));
drop policy if exists devlife_posts_delete on public.devlife_posts;
create policy devlife_posts_delete on public.devlife_posts
  for delete to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()));

-- devlife_likes
drop policy if exists devlife_likes_select on public.devlife_likes;
create policy devlife_likes_select on public.devlife_likes
  for select to authenticated using (public.is_approved());
drop policy if exists devlife_likes_insert on public.devlife_likes;
create policy devlife_likes_insert on public.devlife_likes
  for insert to authenticated
  with check (public.is_approved() and user_id = auth.uid());
drop policy if exists devlife_likes_delete on public.devlife_likes;
create policy devlife_likes_delete on public.devlife_likes
  for delete to authenticated
  using (public.is_professor() or user_id = auth.uid());

-- devlife_comments
drop policy if exists devlife_comments_select on public.devlife_comments;
create policy devlife_comments_select on public.devlife_comments
  for select to authenticated using (public.is_approved());
drop policy if exists devlife_comments_insert on public.devlife_comments;
create policy devlife_comments_insert on public.devlife_comments
  for insert to authenticated
  with check (public.is_approved() and author_id = auth.uid());
drop policy if exists devlife_comments_update on public.devlife_comments;
create policy devlife_comments_update on public.devlife_comments
  for update to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()))
  with check (public.is_professor() or (public.is_approved() and author_id = auth.uid()));
drop policy if exists devlife_comments_delete on public.devlife_comments;
create policy devlife_comments_delete on public.devlife_comments
  for delete to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()));

-- forum_topics
drop policy if exists forum_topics_select on public.forum_topics;
create policy forum_topics_select on public.forum_topics
  for select to authenticated using (public.is_approved());
drop policy if exists forum_topics_insert on public.forum_topics;
create policy forum_topics_insert on public.forum_topics
  for insert to authenticated
  with check (public.is_approved() and author_id = auth.uid()
              and (public.is_professor()
                   or (not pinned and not is_resolved
                       and solution_reply_id is null and views = 0)));
drop policy if exists forum_topics_update on public.forum_topics;
create policy forum_topics_update on public.forum_topics
  for update to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()))
  with check (public.is_professor() or (public.is_approved() and author_id = auth.uid()));
drop policy if exists forum_topics_delete on public.forum_topics;
create policy forum_topics_delete on public.forum_topics
  for delete to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()));

-- forum_replies
drop policy if exists forum_replies_select on public.forum_replies;
create policy forum_replies_select on public.forum_replies
  for select to authenticated using (public.is_approved());
drop policy if exists forum_replies_insert on public.forum_replies;
create policy forum_replies_insert on public.forum_replies
  for insert to authenticated
  with check (public.is_approved() and author_id = auth.uid()
              and (not is_solution or public.is_professor()));
drop policy if exists forum_replies_update on public.forum_replies;
create policy forum_replies_update on public.forum_replies
  for update to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()))
  with check (public.is_professor() or (public.is_approved() and author_id = auth.uid()));
drop policy if exists forum_replies_delete on public.forum_replies;
create policy forum_replies_delete on public.forum_replies
  for delete to authenticated
  using (public.is_professor() or (public.is_approved() and author_id = auth.uid()));

-- reports: quem denunciou e o professor veem; só professor resolve/apaga.
drop policy if exists reports_select on public.reports;
create policy reports_select on public.reports
  for select to authenticated
  using (public.is_professor() or reporter_id = auth.uid());
drop policy if exists reports_insert on public.reports;
create policy reports_insert on public.reports
  for insert to authenticated
  with check (public.is_approved() and reporter_id = auth.uid()
              and status = 'aberta' and resolved_by is null);
drop policy if exists reports_update on public.reports;
create policy reports_update on public.reports
  for update to authenticated
  using (public.is_professor()) with check (public.is_professor());
drop policy if exists reports_delete on public.reports;
create policy reports_delete on public.reports
  for delete to authenticated using (public.is_professor());

-- ----------------------------------------------------------------------------
-- Grants (RLS filtra as linhas; anon não recebe nada)
-- ----------------------------------------------------------------------------
revoke all on
  public.profiles, public.subjects, public.materials, public.schedule_items,
  public.devlife_posts, public.devlife_likes, public.devlife_comments,
  public.forum_topics, public.forum_replies, public.reports
  from public, anon;
grant select, insert, update, delete on
  public.profiles, public.subjects, public.materials, public.schedule_items,
  public.devlife_posts, public.devlife_likes, public.devlife_comments,
  public.forum_topics, public.forum_replies, public.reports
  to authenticated;
grant all on
  public.profiles, public.subjects, public.materials, public.schedule_items,
  public.devlife_posts, public.devlife_likes, public.devlife_comments,
  public.forum_topics, public.forum_replies, public.reports
  to service_role;

revoke all on public.public_profiles, public.user_reputation from public, anon;
grant select on public.public_profiles, public.user_reputation to authenticated;
grant select on public.public_profiles, public.user_reputation to service_role;

revoke all on function public.current_role() from public, anon;
revoke all on function public.is_approved() from public, anon;
revoke all on function public.is_professor() from public, anon;
revoke all on function public.mark_solution(uuid) from public, anon;
revoke all on function public.increment_topic_views(uuid) from public, anon;
grant execute on function public.current_role() to authenticated, service_role;
grant execute on function public.is_approved() to authenticated, service_role;
grant execute on function public.is_professor() to authenticated, service_role;
grant execute on function public.mark_solution(uuid) to authenticated, service_role;
grant execute on function public.increment_topic_views(uuid) to authenticated, service_role;

-- Funções de trigger não são RPC: ninguém chama direto.
revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.guard_profile_fields() from public, anon, authenticated;
revoke all on function public.guard_post_pinned() from public, anon, authenticated;
revoke all on function public.guard_topic_fields() from public, anon, authenticated;
revoke all on function public.guard_reply_solution() from public, anon, authenticated;
revoke all on function public.stamp_report_resolution() from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- Seed: currículo SENAI Técnico em Desenvolvimento de Sistemas (12 matérias,
-- 1.200h). Nomes/descrições/syllabus vindos de constants.ts (CURRICULUM_DATA);
-- horas e semestres conforme a grade oficial. Idempotente via ON CONFLICT.
-- ----------------------------------------------------------------------------
insert into public.subjects
  (id, nome, modulo, semestre_inicio, semestre_fim, horas_total, descricao, syllabus, ordem)
values
  ('logica', 'Lógica de Programação e Algoritmos', 'Módulo Básico', 1, 1, 75,
   'Fundamentos essenciais para a construção de software robusto.',
   array['Variáveis e Tipos de Dados','Operadores e Expressões','Estruturas de Decisão (if/else, switch)','Laços de Repetição (for, while, do-while)','Arrays e Matrizes','Funções e Procedimentos','Algoritmos de Ordenação e Busca','Resolução de Problemas'], 1),
  ('so', 'Sistemas Operacionais', 'Módulo Básico', 1, 1, 90,
   'Entendendo o funcionamento interno dos computadores e servidores.',
   array['Introdução aos Sistemas Operacionais','Kernel e User Space','Gerenciamento de Processos e Threads','Gerenciamento de Memória','Sistemas de Arquivos','Linha de Comando (Linux/Windows)','Virtualização e Containers','Administração Básica de Servidores'], 2),
  ('requisitos', 'Levantamento de Requisitos de Software', 'Módulo Básico', 1, 1, 60,
   'A arte de transformar necessidades de negócio em especificações técnicas.',
   array['Engenharia de Requisitos','User Stories e Critérios de Aceite','Diagramas de Caso de Uso (UML)','Requisitos Funcionais e Não-Funcionais','Prototipação de Interfaces','Documentação Técnica','Técnicas de Elicitação','Validação de Requisitos'], 3),
  ('iot-redes', 'Arquitetura de Redes com IoT', 'Módulo Básico', 1, 1, 75,
   'Conectando o mundo físico à internet de forma segura e eficiente.',
   array['Modelo OSI e TCP/IP','Endereçamento IP e Sub-redes','Protocolos de Rede (HTTP, DNS, DHCP)','Redes Sem Fio e Mobilidade','Introdução ao IoT','Protocolos IoT (MQTT, CoAP)','Segurança em Redes','Monitoramento de Redes'], 4),
  ('db', 'Banco de Dados', 'Módulo Específico I', 2, 2, 75,
   'Modelagem e manipulação de dados relacionais e não-relacionais.',
   array['Modelagem Entidade-Relacionamento','SQL: DDL, DML, DQL','Normalização (1FN, 2FN, 3FN)','Joins, Subqueries e Views','Índices e Otimização de Consultas','Stored Procedures e Triggers','Introdução ao NoSQL (MongoDB)','Backup e Recuperação'], 5),
  ('html-css', 'Linguagem de Marcação (HTML/CSS)', 'Módulo Específico I', 2, 2, 75,
   'A base visual e estrutural da web moderna.',
   array['HTML5 Semântico','CSS3: Seletores e Especificidade','Flexbox e Grid Layout','Design Responsivo e Mobile First','Formulários e Validação','Animações e Transições CSS','Acessibilidade Web (WCAG)','Frameworks CSS (Tailwind/Bootstrap)'], 6),
  ('backend', 'Programação Back-End', 'Módulo Específico I', 2, 3, 225,
   'Construindo o motor das aplicações modernas com Node.js.',
   array['JavaScript Avançado (ES6+)','Node.js e Runtime','Express.js e Roteamento','REST APIs e Padrões','Autenticação (JWT, Sessions)','ORM e Query Builders','Upload de Arquivos','Middleware e Segurança','Testes de API','Documentação com Swagger','WebSockets','Deploy e CI/CD'], 7),
  ('frontend', 'Programação Front-End', 'Módulo Específico I', 3, 4, 150,
   'Interfaces ricas e reativas com React e Next.js.',
   array['JavaScript para o DOM','React: Componentes e JSX','Props, State e Ciclo de Vida','Hooks (useState, useEffect, useContext)','React Router e Navegação','Consumo de APIs (fetch/axios)','Gerenciamento de Estado','Next.js e SSR/SSG','Estilização (CSS Modules, Tailwind)','Performance e Otimização'], 8),
  ('mobile', 'Programação para Dispositivos Móveis', 'Módulo Específico I', 3, 4, 120,
   'Desenvolvimento multiplataforma de alta performance.',
   array['Fundamentos Mobile (Android/iOS)','React Native e Expo','Navegação Mobile','Componentes Nativos e UI','Consumo de APIs no Mobile','Armazenamento Local (AsyncStorage, SQLite)','Câmera, GPS e Sensores','Build e Publicação (Play Store/App Store)'], 9),
  ('iot-advanced', 'Internet das Coisas Aplicada', 'Módulo Específico I', 4, 4, 75,
   'Projetos avançados de automação, telemetria e Edge Computing.',
   array['ESP32 e Arduino','Sensores e Atuadores','Comunicação Serial e I2C','Edge Computing','Dashboards de Monitoramento','Integração com Cloud (AWS IoT, Firebase)','Projetos de Automação','Data Analytics com IoT'], 10),
  ('testes', 'Testes e Qualidade de Software', 'Módulo Específico II', 4, 4, 45,
   'Garantindo a qualidade e confiabilidade do seu código.',
   array['Fundamentos de Teste de Software','Testes Unitários (Jest)','Testes de Integração','Testes E2E (Cypress/Playwright)','TDD - Test Driven Development','Code Coverage e Métricas','Testes de Usabilidade','Automação de Testes'], 11),
  ('projetos', 'Metodologia e Projetos de Software', 'Módulo Específico II', 2, 4, 135,
   'Colocando tudo em prática com metodologias ágeis e projetos reais.',
   array['Metodologias Ágeis (Scrum, Kanban)','Product Discovery e Design Thinking','Git e Versionamento de Código','Planejamento de Sprint','Desenvolvimento de MVP','Code Review e Pair Programming','Apresentação e Pitch','Gestão de Projetos com Ferramentas (Jira, Trello)'], 12)
on conflict (id) do update set
  nome = excluded.nome,
  modulo = excluded.modulo,
  semestre_inicio = excluded.semestre_inicio,
  semestre_fim = excluded.semestre_fim,
  horas_total = excluded.horas_total,
  descricao = excluded.descricao,
  syllabus = excluded.syllabus,
  ordem = excluded.ordem;

-- ----------------------------------------------------------------------------
-- Storage: bucket privado 'devlife' (30 MB, só imagens, AVIF/WebP/JPEG/PNG/GIF).
-- Só roda onde o schema storage existe (Supabase); em Postgres puro é pulado.
-- Convenção de caminho: '<uid>/<arquivo>' (pasta = dono do upload).
-- ----------------------------------------------------------------------------
do $$
begin
  if exists (select 1 from pg_tables
              where schemaname = 'storage' and tablename = 'buckets')
     and exists (select 1 from pg_tables
                  where schemaname = 'storage' and tablename = 'objects') then

    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('devlife', 'devlife', false, 31457280,
            array['image/avif', 'image/webp', 'image/jpeg', 'image/png', 'image/gif'])
    on conflict (id) do update set
      public = false,
      file_size_limit = 31457280,
      allowed_mime_types = array['image/avif', 'image/webp', 'image/jpeg', 'image/png', 'image/gif'];

    execute 'drop policy if exists devlife_storage_select on storage.objects';
    execute $p$
      create policy devlife_storage_select on storage.objects
        for select to authenticated
        using (bucket_id = 'devlife' and public.is_approved())
    $p$;

    execute 'drop policy if exists devlife_storage_insert on storage.objects';
    execute $p$
      create policy devlife_storage_insert on storage.objects
        for insert to authenticated
        with check (bucket_id = 'devlife'
                    and public.is_approved()
                    and (storage.foldername(name))[1] = auth.uid()::text)
    $p$;

    execute 'drop policy if exists devlife_storage_update on storage.objects';
    execute $p$
      create policy devlife_storage_update on storage.objects
        for update to authenticated
        using (bucket_id = 'devlife'
               and (public.is_professor()
                    or (storage.foldername(name))[1] = auth.uid()::text))
        with check (bucket_id = 'devlife'
                    and (public.is_professor()
                         or (storage.foldername(name))[1] = auth.uid()::text))
    $p$;

    execute 'drop policy if exists devlife_storage_delete on storage.objects';
    execute $p$
      create policy devlife_storage_delete on storage.objects
        for delete to authenticated
        using (bucket_id = 'devlife'
               and (public.is_professor()
                    or (storage.foldername(name))[1] = auth.uid()::text))
    $p$;
  end if;
end $$;
