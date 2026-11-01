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

Source for the published site is in `deploy/`.

## Status

Customer-facing site with barn listings + Nursery holding page.

## Owner admin

Sign-in: https://bluebarn.com.au/#/signin  
Password is stored in Supabase function `public.moderator_secret()`.

## Working in Cursor

Open this folder only: `C:\Users\Justin\Clients\blue-barn`
