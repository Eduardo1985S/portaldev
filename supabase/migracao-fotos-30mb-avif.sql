-- Migração: fotos da Rede Dev até 30 MB, com AVIF (23/12/2026)
-- Rodar uma vez no SQL Editor do Supabase (projeto portaldev).
-- O app já reduz a foto no navegador (máx. 1920 px, AVIF/WebP/JPEG),
-- então o arquivo que sobe é bem menor; o limite de 30 MB do bucket é
-- a margem de segurança para o arquivo já otimizado e formatos de fallback.
-- Idempotente: rodar de novo não quebra nada.

update storage.buckets
   set file_size_limit = 31457280,  -- 30 MB
       allowed_mime_types = array[
         'image/avif', 'image/webp', 'image/jpeg', 'image/png', 'image/gif'
       ]
 where id = 'devlife';

-- Conferência (deve retornar 31457280 e os 5 tipos acima):
-- select id, public, file_size_limit, allowed_mime_types
--   from storage.buckets where id = 'devlife';
