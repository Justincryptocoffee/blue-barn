-- Editable website copy for the Blue Barn owner dashboard.
-- Public visitors can read the current copy. Writes go through a
-- SECURITY DEFINER RPC gated by the existing owner password check.
-- Safe to re-run: objects are created if missing, and the seed does
-- not overwrite copy the owner has already saved.

create table if not exists public.site_content (
  id smallint primary key default 1,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_content_singleton check (id = 1),
  constraint site_content_is_object check (jsonb_typeof(content) = 'object')
);

comment on table public.site_content is
  'Singleton row of owner-editable website wording, hours, contact details, and footer copy.';

alter table public.site_content enable row level security;

revoke all on table public.site_content from public, anon, authenticated;
grant select on table public.site_content to anon, authenticated;
grant select, insert, update, delete on table public.site_content to service_role;

drop policy if exists "public read site content" on public.site_content;
create policy "public read site content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

create or replace function public.site_content_defaults()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select '{
    "brand_name": "Blue Barn",
    "brand_tagline": "Campbells Creek · Victoria",
    "hero_heading": "Blue Barn",
    "hero_lede": "Farm produce and vintage goods with Paul and Angela. Open every Saturday and Sunday, 10am–4pm.",
    "hours_summary": "Every Saturday and Sunday, 10am–4pm",
    "produce_heading": "Fresh eggs, tomatoes and potatoes this weekend",
    "produce_body": "Fresh eggs. Freshly grown tomatoes. Freshly grown potatoes. Available in abundance every weekend at Blue Barn, Campbells Creek.",
    "produce_eggs_title": "Fresh eggs",
    "produce_eggs_body": "Free-range eggs, ready for the weekend shop.",
    "produce_tomatoes_title": "Freshly grown tomatoes",
    "produce_tomatoes_body": "Available in abundance every weekend.",
    "produce_potatoes_title": "Freshly grown potatoes",
    "produce_potatoes_body": "Available in abundance every weekend.",
    "offerings_heading": "At the farm and in the barn",
    "offerings_intro": "Come for the weekend produce, then have a rummage through the vintage goods.",
    "visit_quick_heading": "Open this weekend",
    "visit_quick_intro": "Pull off the Midland Highway at Campbells Creek. Cash or card. No postage and no online checkout.",
    "items_heading": "Items for sale",
    "items_intro": "A fresh rummage every weekend. Spotted something? Come and grab it — first in, best dressed.",
    "sold_heading": "Recently sold",
    "sold_intro": "Gone to a good home. This is why it pays to visit early.",
    "nursery_heading": "Nursery",
    "nursery_lede": "Gardenias, fruit trees, and plants grown for country gardens.",
    "nursery_body": "This is a holding page while we finish the full nursery catalogue. Come visit the farm on weekends to see what’s ready to take home. Plants, flowers and hanging plants are also part of what Blue Barn offers.",
    "nursery_visit_heading": "Visit the farm nursery",
    "nursery_hours_note": "Pull off the Midland Highway at Campbells Creek and wander through. Open every Saturday and Sunday, 10am–4pm. Nursery stock is cash or card at the farm — no postage, no online checkout yet.",
    "visit_heading": "Visit the farm",
    "visit_body": "Pull off the Midland Highway and follow the big blue gates. We're a real working farm — bring cash or your card, have a wander through the shed, and take home a treasure. No postage, no online checkout: it all happens here at the barn.",
    "address": "62 Midland Highway, Campbells Creek VIC 3451",
    "opening_hours": "Open every Saturday and Sunday · 10am–4pm",
    "phone": "0450 734 059",
    "email": "hello@bluebarn.com.au",
    "footer_line": "© 2026 Blue Barn · Campbells Creek, Victoria",
    "footer_note": "",
    "nursery_footer_line": "© 2026 Blue Barn · Nursery · Campbells Creek, Victoria"
  }'::jsonb;
$$;

revoke all on function public.site_content_defaults() from public, anon, authenticated;
grant execute on function public.site_content_defaults() to service_role;

create or replace function public.update_site_content(p_secret text, p_content jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  allowed text[] := array[
    'brand_name',
    'brand_tagline',
    'hero_heading',
    'hero_lede',
    'hours_summary',
    'produce_heading',
    'produce_body',
    'produce_eggs_title',
    'produce_eggs_body',
    'produce_tomatoes_title',
    'produce_tomatoes_body',
    'produce_potatoes_title',
    'produce_potatoes_body',
    'offerings_heading',
    'offerings_intro',
    'visit_quick_heading',
    'visit_quick_intro',
    'items_heading',
    'items_intro',
    'sold_heading',
    'sold_intro',
    'nursery_heading',
    'nursery_lede',
    'nursery_body',
    'nursery_visit_heading',
    'nursery_hours_note',
    'visit_heading',
    'visit_body',
    'address',
    'opening_hours',
    'phone',
    'email',
    'footer_line',
    'footer_note',
    'nursery_footer_line'
  ];
  cleaned jsonb := public.site_content_defaults();
  key text;
  value text;
  max_len integer;
begin
  if not public.check_moderator(p_secret) then
    raise exception 'Not authorised.' using errcode = '28000';
  end if;

  if p_content is null or jsonb_typeof(p_content) <> 'object' then
    raise exception 'Site content must be an object.' using errcode = '22023';
  end if;

  foreach key in array allowed loop
    if p_content ? key then
      if jsonb_typeof(p_content -> key) <> 'string' then
        raise exception 'Site content field % must be text.', key using errcode = '22023';
      end if;
      value := btrim(p_content ->> key);
      max_len := case
        when key in ('hero_lede', 'produce_body', 'visit_body', 'nursery_body', 'nursery_hours_note') then 800
        when key in ('phone', 'email') then 80
        when key in ('brand_name', 'hero_heading', 'nursery_heading') then 80
        else 240
      end;
      if key <> 'footer_note' and char_length(value) < 1 then
        raise exception 'Please fill in every website content field except the optional footer note.' using errcode = '22023';
      end if;
      if char_length(value) > max_len then
        raise exception 'Site content field % is too long.', key using errcode = '22023';
      end if;
      cleaned := jsonb_set(cleaned, array[key], to_jsonb(value), true);
    end if;
  end loop;

  insert into public.site_content (id, content, updated_at)
  values (1, cleaned, now())
  on conflict (id) do update
    set content = excluded.content,
        updated_at = now();

  return cleaned;
end;
$$;

revoke all on function public.update_site_content(text, jsonb) from public;
grant execute on function public.update_site_content(text, jsonb) to anon, authenticated, service_role;

insert into public.site_content (id, content)
values (1, public.site_content_defaults())
on conflict (id) do nothing;
