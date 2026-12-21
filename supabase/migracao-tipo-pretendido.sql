-- PortalDev — tipo pretendido no cadastro (idempotente, pode rodar mais de uma vez)
-- A pessoa escolhe "Eu sou" no cadastro; isso fica guardado em tipo_pretendido
-- só para o professor ver e corrigir. O tipo final é profiles.role, definido
-- pelo professor na aprovação. Ninguém se autopromove: conta nova nasce
-- role='aluno', status='pendente', e is_professor() exige aprovado.

alter table public.profiles
  add column if not exists tipo_pretendido text
  check (tipo_pretendido in ('professor', 'aluno', 'ex_aluno'));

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
