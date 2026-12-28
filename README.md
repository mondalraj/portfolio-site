# Rajib Mondal's portfolio

The source of [rajibmondal.vercel.app](https://rajibmondal.vercel.app), built with Next.js. Every page is static; the only server code records visits from tagged links.

## Run it

Needs Node 22.

```bash
npm install
npm run dev
```

## Change the content

All text lives in `content/`:

- `site.ts`: name, links and page description
- `outcomes.ts`: the eight seats in the cabin plan
- `career.ts`: roles, education and skills
- `projects.ts`: side projects
- `writing.ts`: articles and videos

## Check it

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` runs against the production build, so build first.

## Environment variables

All optional.

- `NEXT_PUBLIC_CONTACT_EMAIL`: shows an email address on the site. Redeploy after changing it.
- `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`: record visits to links such as `/?source=linkedin` in a Google Sheet, as date, source, city, country and coordinates.
