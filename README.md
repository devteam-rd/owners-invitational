# The Owners Invitational — event hub

Internal home for **The Owners Invitational, Hosted by Rotate Digital**. Invite-only, March 4–7, 2027, at JW Marriott Phoenix Desert Ridge. The event team uses this to keep the schedule, hospitality, and marketing in one place and to add to it over time.

The look follows Phil Stewart’s December 2, 2026 brand boards: cream `#F2E9DF`, ink `#121D18`, forest `#16221C`, teal `#059087`, and a gold hairline `#C4A574`. Headings are Bodoni Moda, standing in for the Didone wordmark. Body text is Source Sans 3. The stacked lockup and flag-in-ring mark are the logo crops in `public/brand/`.

This is an internal page. It sends `noindex` and `robots.txt` disallows every crawler.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The index redirects to the schedule.

```bash
npm run build
npm start
```

## Editing content

Copy lives in typed files under `content/`, separate from the components. Edit the values and refresh. You do not need to touch the layout to change a time, a vendor, or an idea.

| What you want to change | File |
| --- | --- |
| Dates, venue, official name | `content/site.ts` |
| Nav labels and tab order | `content/nav.ts` |
| Links strip (every tab) | `content/links.ts` |
| Schedule, glance facts, key vendors | `content/schedule.ts` |
| Hospitality action items, form, ideas | `content/hospitality.ts` |
| Marketing vendors | `content/marketing.ts` |
| Logo paths, venue photos, color swatches | `content/brand.ts` |

A few rules the page already enforces:

- Hospitality ideas, cocktails, and mocktails render as **unordered bullets**. Add a string to the array. Do not number the entries — the team has not prioritised them.
- The schedule is **tentative**. Set `confirmed: true` only on the 1:00 PM MST shotgun starts (Palmer Course Friday, Faldo Course Saturday). Leave everything else as `TBC`.
- Sunday is departures only. The public site still shows a fuller schedule in places. Do not copy those times in unless the team confirms them.
- Hotel booking stays on the Schedule “at a glance” block, not in the links strip.

The pre-event attendee form is a preview. It does not submit anywhere.

## Adding a tab

The nav is one list, `navItems` in `content/nav.ts`. Order in that array is the order on the page.

1. Add an entry, for example `{ slug: "sponsors", label: "Sponsors", href: "/sponsors" }`.
2. Put the new copy in `content/sponsors.ts`.
3. Add `app/sponsors/page.tsx` and render that copy with the existing pieces (`PageIntro`, `Section`, `DataTable`, `BulletList`).

The header, links strip, and footer are shared. They pick up the new tab from `navItems`.

## Logos

Crops are low resolution, so the layout keeps them small. Paths are in `content/brand.ts`.

| File | Use |
| --- | --- |
| `public/brand/lockup-wordmark.png` | Header lockup |
| `public/brand/mark-primary.png` | Mark on cream (footer, form) |
| `public/brand/mark-small-cream.png` | Spare |
| `public/brand/mark-small-dark.png` | Spare, dark field |
| `public/brand/avatar.png` | Favicon |

When a vector arrives, replace the file and keep the name, or change the path in `content/brand.ts`. SVG works. If the favicon mark changes, update `icons` in `app/layout.tsx` (it points at `/brand/avatar.png`).

Venue photos are in `public/venue/`.

## Deploying to Vercel

The app is a standard Next.js App Router project. No environment variables and no extra build settings.

1. In Vercel, choose **Add New… → Project**.
2. **Import** this GitHub repository.
3. Framework preset: **Next.js**. Root directory: the repository root. Build command: `npm run build` (the default).
4. Leave environment variables empty.
5. Deploy.

Vercel will also build a preview for each pull request. Production should track `main` once this is merged.

`noindex` and a disallow-all `robots.txt` are part of the app, so the deployment stays out of search results. It is still reachable by anyone with the URL — treat the Vercel project as internal (team access, or a password protection layer in the Vercel project settings if the link should not be guessable).
