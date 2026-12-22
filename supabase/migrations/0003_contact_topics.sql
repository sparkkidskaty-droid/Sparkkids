-- Spark Kids: let people write about donating, sponsoring or volunteering
-- without inventing a camper. Existing rows are all camp signups.

alter table public.camp_interest
  add column if not exists topic text not null default 'camp'
    check (topic in ('camp', 'donate', 'sponsor', 'volunteer', 'question'));

alter table public.camp_interest alter column camper_name drop not null;
alter table public.camp_interest alter column camper_age drop not null;

-- Camp signups still need a camper.
alter table public.camp_interest
  add constraint camp_signup_has_camper
  check (topic <> 'camp' or (camper_name is not null and camper_age is not null));
