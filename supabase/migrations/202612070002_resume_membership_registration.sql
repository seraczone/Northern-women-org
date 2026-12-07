-- Resume new public membership applications after the temporary registration pause.
drop trigger if exists membership_registration_pause_guard on public.membership_applications;
drop function if exists public.block_membership_registration_while_paused();

drop policy if exists "membership_public_application_insert" on public.membership_applications;
create policy "membership_public_application_insert"
on public.membership_applications for insert to anon, authenticated
with check (
  payment_status = 'unpaid'
  and membership_status = 'pending'
  and terms_accepted = true
  and conduct_accepted = true
  and privacy_accepted = true
);
