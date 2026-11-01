# Blue Barn local notes

- Hosting is Cloudflare Workers (`wrangler deploy`), not Vercel
- Do not commit secrets
- Supabase URL/anon key go in client config / `.env.local` when source is restored
- Owner password lives in Supabase `public.moderator_secret()`
