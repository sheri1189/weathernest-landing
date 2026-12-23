# Weathernest landing page

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and lucide-react. Static site, no backend or database.

## Requirements

Node.js 20.9 or newer and npm.

## Add your APK

Copy your build to:

```
public/apk_file/weather.apk
```

Every download button points to `NEXT_PUBLIC_APK_URL`, which defaults to the Expo build page:

```
https://expo.dev/accounts/itsme.shaharyar/projects/weathernest/builds/3baf537b-7237-47b7-97ca-1df74e86de94
```

To serve a local file instead, set `NEXT_PUBLIC_APK_URL=/apk_file/weather.apk`.

GitHub rejects files over 100 MB. If your APK is larger, upload it somewhere else (for example a GitHub Release) and set `NEXT_PUBLIC_APK_URL` to that link.

## Environment variables

| Name | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_APK_URL` | Download link | Expo build URL (see above) |
| `NEXT_PUBLIC_SITE_URL` | Public address used for SEO, sitemap and link previews | Vercel production domain, else `http://localhost:3000` |

For local overrides, copy `.env.example` to `.env.local`. Variables are read at build time, so rebuild or redeploy after changing them.

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run typecheck
npm run build
npm run start
```

## Push to GitHub

Create an empty repository on GitHub, then run this in the project folder, replacing `YOUR_USERNAME`:

```bash
git init
git add .
git commit -m "Weathernest landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weathernest-landing.git
git push -u origin main
```

## Deploy to Vercel

From the dashboard: open https://vercel.com/new, import the repository, keep the detected Next.js settings, add any environment variables and deploy.

From the command line:

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

## Where to edit

| What | File |
| --- | --- |
| Colors, fonts, sky gradients | `src/styles/theme.css` |
| Page sections | `src/components/sections/` |
| Screenshots list | `src/lib/screens.ts` and `public/screens/` |
| FAQ answers | `src/components/sections/Faq.tsx` |
| Privacy text | `src/app/privacy/page.tsx` |
| Site name, description, nav | `src/lib/site.ts` |

The browser theme color in `src/app/layout.tsx` and the icon in `src/app/icon.svg` hold their own color values, because neither can read CSS variables.

Fonts (Gloock and Figtree) are bundled in `src/app/fonts` under the SIL Open Font License.
