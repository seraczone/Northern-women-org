-- Pause new public membership applications without changing or deleting existing data.
drop policy if exists "membership_public_application_insert" on public.membership_applications;

create or replace function public.block_membership_registration_while_paused()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  raise exception 'Membership registration is temporarily paused (HTTP 402)';
end;
$$;

drop trigger if exists membership_registration_pause_guard on public.membership_applications;
create trigger membership_registration_pause_guard
before insert on public.membership_applications
for each row execute function public.block_membership_registration_while_paused();
