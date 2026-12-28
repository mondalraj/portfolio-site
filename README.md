# Mondal's portfolio

The source of [mondalventures.online](https://mondalventures.online), built with Next.js. Every page is static; the only server code records visits from tagged links.

## Run it

Needs Node 22.

```bash
npm install
npm run dev
```

## Change the content

All text lives in `content/`:

- `site.ts`: name, address and page description
- `outcomes.ts`: the eight seats in the cabin plan
- `career.ts`: roles, education and skills
- `projects.ts`: side projects
- `writing.ts`: articles and videos

The site deliberately shows no first name, photo, contact details, external links or full employer names. `npm test` checks for the name, contact details and links. Store only the first letters of an employer in `career.ts`.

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

- `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`: record visits to links such as `/?source=newsletter` in a Google Sheet, as date, source, city, country and coordinates.
