# Global Surf IT Kochi website

Next.js (App Router), TypeScript and Tailwind CSS.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:3000. Pages work without email settings. The forms show "This did not send" until `RESEND_API_KEY` and `EMAIL_FROM` are set.

If `npm install` reports a permission error for `~/.npm`, some cache files belong to the root user. `sudo chown -R $(id -u):$(id -g) ~/.npm` fixes it.

## Check it

| Command | What it does |
|---|---|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm test` | Form rules, CV checks, rate limit, gallery layout |
| `npm run build` | Production build |
| `npm run test:e2e` | Main journeys and accessibility, in Google Chrome. Builds the site with test reels first, so run `npm run build` again before `npm start`. No real email is sent. |

To test in the Safari and Firefox engines as well, run `npx playwright install webkit firefox`, then `ALL_BROWSERS=1 npm run test:e2e`.

## Deploy

The site needs a server that runs Node.js; it cannot be exported as static files because of the forms.

1. Set the variables from `.env.example` on the host. `NEXT_PUBLIC_SITE_URL` must be set **before** the build, because it goes into the sitemap and sharing links.
2. Verify the sending domain with Resend, and use an address on it for `EMAIL_FROM`.
3. Run `npm ci`, `npm run build`, then `npm start`. Set `PORT` to change the port.
4. Put HTTPS in front of it, with a proxy that sets `X-Forwarded-For`. Set `TRUSTED_PROXY_COUNT` to the number of proxies.

Things to check on the host:

- **Upload size.** CVs can be up to 4 MB, because Vercel refuses requests over 4.5 MB. Any other host must allow request bodies of at least 5 MB. To change the limit, edit `CV_MAX_MB` in `lib/schemas.ts`.
- **Rate limiting** is counted in one server's memory. With several servers or serverless functions, use a shared store in `lib/rate-limit.ts`.

## Change the content

Everything editable is in `content/`. TypeScript reports missing or misspelt fields.

| File | Holds |
|---|---|
| `jobs.ts` | Open roles and where applications go |
| `events.ts` | Gallery events and photos |
| `companies.ts` | The four group companies |
| `site.ts` | Address, phone, emails, figures, teams, contact topics, social links, reels wording, footer note |

### Add a job

Copy a block in `content/jobs.ts` and change it. `id` must be unique; it is used in the link `/careers?role=<id>`. `email` is where applications go. Delete a block to close a role.

To let Google show the role in job search, add confirmed details:

```ts
posting: {
  datePosted: "YYYY-MM-DD",
  validThrough: "YYYY-MM-DD", // optional
  employmentType: "FULL_TIME",
  hiringOrganization: "Global Surf IT Pvt Ltd",
  address: { street: "...", locality: "Kochi", region: "Kerala", postalCode: "682303", country: "IN" },
},
```

### Add an event with photos

1. Put the photos in `media/events/<slug>/`. JPEG, about 2400px wide. The site makes the smaller sizes itself.
2. In `content/events.ts`, import the photos and copy a block to the top of the list. Newest goes first.
3. Set `slug` (used in the address), `title`, `category`, `description`, `cover` and `photos`. Describe each photo in `alt`: it is the caption, and what screen readers say.
4. Add `date: "YYYY-MM-DD"` to show the month. The year filter appears once events cover more than one year.

A new category gets its own filter button.

### Replace the office video

```bash
npm run compress-video -- path/to/new-video.mp4
```

Then replace `media/office/banner.jpg` with the first frame, and set `imageNote` to `""` in `content/site.ts` once no 3D images are left. The pictures shown when a page is shared are in `public/og/` (1200 × 630).

### Instagram reels

The home and gallery pages show the four newest videos from one Instagram account, checked about once an hour. The section stays hidden until it is connected and has at least three videos.

1. The Instagram account must be a professional one, in a Meta business portfolio.
2. In a Meta app owned by that portfolio, set up Instagram with Unified Login and the `instagram_basic` permission, then generate an access token.
3. Set `INSTAGRAM_ACCOUNT_ID` and `INSTAGRAM_ACCESS_TOKEN` on the host and deploy again.

If the token expires, pages keep the last reels until the next deploy, then the section is hidden. The server log says "Instagram answered" with the error number. To change accounts, set both variables again and edit `social` and `reelsSection` in `content/site.ts`.

## Forms and privacy

- Browser and server use the same rules, in `lib/schemas.ts`.
- CVs are checked by their contents, held in memory only while the email is sent, and never saved or logged.
- To use another email provider, add a function to `providers` in `lib/email.ts` and set `EMAIL_PROVIDER`.
