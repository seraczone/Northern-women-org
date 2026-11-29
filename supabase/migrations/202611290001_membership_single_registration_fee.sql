-- Enforce one membership registration category and a fixed annual fee for new applications.
-- Existing application rows and their historical fees/categories remain unchanged.
create or replace function public.enforce_single_membership_registration_fee()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    if new.membership_year <> 2027 then
      raise exception 'Membership year is fixed at 2027';
    end if;

    if new.membership_type is distinct from 'new' then
      raise exception 'Use the single Membership Registration category';
    end if;

    if new.fee <> 40000 then
      raise exception 'The annual membership registration fee is NGN 40,000';
    end if;

    new.membership_code := null;
  end if;

  return new;
end;
$$;

-- The single fee guard now owns the fixed-year rule and no longer accepts renewal codes.
drop trigger if exists membership_application_code_and_year_guard on public.membership_applications;
drop function if exists public.enforce_membership_code_and_year();
revoke all on function public.verify_nwi_membership_code(text, text) from public, anon, authenticated;
drop function if exists public.verify_nwi_membership_code(text, text);

drop trigger if exists membership_single_registration_fee_guard on public.membership_applications;
create trigger membership_single_registration_fee_guard
before insert on public.membership_applications
for each row execute function public.enforce_single_membership_registration_fee();
