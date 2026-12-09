-- Allow "sell your credits" offers in the leads table (we buy credits too).
alter table public.leads drop constraint if exists leads_kind_check;
alter table public.leads add constraint leads_kind_check check (kind in ('quote', 'alerts', 'sell'));
