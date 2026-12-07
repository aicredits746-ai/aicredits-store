# AI Credit Shop

Next.js 16 (App Router) + Tailwind v4 + Motion + Supabase.

- `/` — storefront (reads platforms/products/stock from Supabase, cached; falls back to demo data if Supabase isn't configured)
- `/products` — all credit packs with search, platform filter and sorting
- `/credits` — platform hub; `/credits/[platform]` — SEO landing page per platform
- `/credits/[platform]/[slug]` — product page with checkout → hands the order to Telegram (slug is editable in admin)
- `/compare`, `/compare/[slug]` — comparison table, cost per $1, head-to-head pages (content in `src/lib/content.ts`)
- `/use-cases`, `/use-cases/[slug]` — "best credits for…" pages (content in `src/lib/content.ts`)
- `/tools/credit-calculator` — how long a pack lasts / which pack to buy
- `/faq`, `/about`, `/contact` (contact form saves to `leads`)
- `/guides`, `/guides/[slug]` — SEO guides (content in `src/lib/guides.ts`)
- `/terms`, `/privacy`, `/refund-policy` — legal pages (**review before launch**)
- `/admin` — dashboard, orders, leads, inventory, products, platforms, waitlist

## Setup

1. **Create a Supabase project** at https://supabase.com.
2. **Run the schema**: Dashboard → SQL Editor → paste `supabase/migrations/0001_init.sql` → Run.
   Creates tables, row-level security, stock/fulfilment functions and seed data.
   Then run `supabase/migrations/0002_grants.sql` the same way (table privileges — newer Supabase projects don't grant them automatically).
3. **Env vars**: copy `.env.example` to `.env.local` and fill in values from Project Settings → API.
4. **Create your admin user**: Dashboard → Authentication → Users → *Add user* (email + password, auto-confirm). Then in SQL Editor:
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'you@example.com';
   ```
5. **Disable public sign-ups** (recommended): Authentication → Sign In / Providers → turn off "Allow new users to sign up".
6. `npm run dev` → open http://localhost:3000/admin

## How data flows

| Table       | What it holds                                                   |
| ----------- | --------------------------------------------------------------- |
| `providers` | AWS, GCP, Azure, OpenAI, Claude… (toggle *coming soon* / visible) |
| `products`  | Credit packs: price, compare-at price, badge, validity           |
| `inventory` | One row per deliverable item (code / login). Status: available → sold / replaced / disabled |
| `orders`    | Customer email, amount, coin, tx hash, status, delivered item    |
| `waitlist`  | Emails from “Notify me” on coming-soon providers                 |
| `leads`     | Bulk/custom quote requests and restock-alert sign-ups           |
| `admins`    | Which auth users can access `/admin`                             |

- **Prices and stock counts are private.** The website only shows "Price on request" and Available / Restocking (any `available` inventory row = Available). Anonymous visitors cannot read `price` / `compare_at` from the database; prices are still stored for orders and revenue in admin.
- `fulfill_order(order_id)` atomically picks one available item, marks it sold and the order delivered.
- `replace_order_item(order_id)` handles the replacement guarantee.
- Every admin change refreshes the public catalog immediately (`updateTag("catalog")`).

## Environment variables (`.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Database + admin login |
| `NEXT_PUBLIC_TELEGRAM_USERNAME` | yes | All Telegram / checkout buttons |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Canonical URLs + sitemap |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | optional | Email shown on /contact |
| `NEXT_PUBLIC_GA_ID` | optional | GA4; leads are sent as `generate_lead` events |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | optional | Search Console / Bing verification |

## SEO checklist after launch

1. Verify the domain in Google Search Console and Bing Webmaster Tools (set the env vars above), then submit `/sitemap.xml`.
2. In GA4, mark `generate_lead` as a key event.
3. Test a few URLs with Google's Rich Results Test (products, FAQ, breadcrumbs, articles).
4. Publish new guides regularly (`src/lib/guides.ts`) and build backlinks.

## Next steps

- Crypto payment gateway (e.g. NOWPayments / Cryptomus / Coinbase Commerce) → checkout page + webhook that creates the order and calls `fulfill_order` using the service-role key (server-only).
- Delivery email (e.g. Resend) when an order is fulfilled.
