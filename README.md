# Bakersfield Dirt

Four public pages for material sales, dirt delivery, haul-away and trucking in Kern County. Built with the Next.js App Router, strict TypeScript, pnpm and vanilla CSS.

## Run locally

Use Node.js 22 LTS or newer and the pnpm version in `package.json`.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm lint`, `pnpm typecheck` and `pnpm build` to check a change. Use `pnpm start` to serve a production build. Vercel can build the repository with its Next.js preset.

## Quote inquiries

The contact form sends one quote notification through SMTP.com. The footer address in `src/lib/company.ts` is both the sender and the recipient. When a visitor provides an email address, it becomes the Reply-To address. A phone number appears in the quote details. Visitors see confirmation on the page after SMTP.com accepts the message.

Set `SMTP_API` and `SMTP_CHANNEL` in `.env.local` or the deployment’s server environment, then restart or redeploy. Verify the sender domain’s DKIM in SMTP.com for inbox delivery. Without credentials, the form opens a prefilled email draft. The same draft is available if SMTP.com fails to confirm acceptance.

## Content and assets

- [Company and page plan](docs/company.md)
- [Design guide](docs/style-guide.md)
- Shared services, material descriptions and contact details live in `src/lib/company.ts`.
- Jobsite photography is reused from the [existing website](https://bakersfielddirt.com/). Confirm rights to reuse its Durable/Getty images on the new host before publishing, or replace them with company photography.
- Catalog close-ups illustrate material families. Poly Haven sources are [Dirt Floor](https://polyhaven.com/a/dirt_floor), [Gravel Floor](https://polyhaven.com/a/gravel_floor), [Rocky Gravel](https://polyhaven.com/a/rocky_gravel), [Sand 02](https://polyhaven.com/a/sand_02), [Asphalt 02](https://polyhaven.com/a/asphalt_02) and [Dry River Pebbles](https://polyhaven.com/a/dry_river_pebbles).
- Barlow Condensed, Manrope and DM Mono are served locally. Their licenses are in `public/fonts`.
