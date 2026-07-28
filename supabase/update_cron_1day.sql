-- Atualiza o job pg_cron para deletar flyers/eventos 1 dia após a data do evento
-- (antes era 2 dias). Rode no SQL Editor do Supabase.

-- Remove o job antigo (se existir) e recria com o novo intervalo
SELECT cron.unschedule('deletar-eventos-expirados');

SELECT cron.schedule(
  'deletar-eventos-expirados',
  '0 3 * * *',   -- roda todo dia às 3h da manhã
  $$
    DELETE FROM public.eventos
    WHERE data_evento < (CURRENT_DATE - INTERVAL '1 day');
  $$
);
