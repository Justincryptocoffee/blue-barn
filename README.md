# Blue Barn

Customer site for Blue Barn (Campbells Creek, Victoria).

- Live: https://bluebarn.com.au
- Cloudflare Worker: `blue-barn`
- Domains: `bluebarn.com.au`, `www.bluebarn.com.au`
- Supabase project: `blue-barn` (ref: `kzaphelbwfzldfpycibg`)

## Hosting

Static site on **Cloudflare Workers** (static assets). Deploy from this repo:

```bash
npm install
npm run deploy
```

Source for the published site is in `deploy/`. Run `npm run build` to check the static files before deploying.

When the Blue Barn Facebook page exists, set `SOCIAL.facebook` in `deploy/assets/site.js`. Until then the site shows no Facebook link.

## Status

Customer-facing site with barn listings + Nursery holding page.

## Owner admin

Sign-in: https://bluebarn.com.au/#/signin  
Password is stored in Supabase function `public.moderator_secret()`.

The owner dashboard can edit website wording, hours, contact details and the footer after `supabase/migrations/20261231_site_content.sql` is applied in the Blue Barn Supabase project. Until that SQL is applied, the public pages keep the static copy in `deploy/`.

## Working in Cursor

Open this folder only: `C:\Users\Justin\Clients\blue-barn`
