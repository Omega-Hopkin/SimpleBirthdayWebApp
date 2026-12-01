# 🎂 Simple Birthday Web App

A personal birthday website celebrating a special mutual connection.

Soft claymorphism, a little confetti, a letter, a stories reel, and a place to leave a wish. Fork it, rename the hero, drop in your photos, and you have a birthday site that feels handmade rather than templated.

---

## Overview

This is a reusable React template for a one-page-feeling birthday microsite. It was built as a warm, intimate gift: celebratory without being loud, personal without being heavy.

The celebrated person is anonymous here on purpose. Swap the name, the letter, and the photos, and the whole site becomes yours.

**Live demo:** add your Netlify / Vercel URL here once deployed.

---

## Screenshots

| Home | Letter | Stories | Message |
| --- | --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Letter](docs/screenshots/letter.png) | ![Stories](docs/screenshots/stories.png) | ![Message](docs/screenshots/message.png) |

---

## Features

- **Confetti welcome** — a one-shot burst on the home page, sized to the viewport
- **Stories mode** — Instagram-style 9:16 slides with progress bars, tap zones, and pause on hold
- **Birthday letter** — a clay modal with a handwritten feel (Caveat + Pacifico)
- **Wish form** — message + optional photo, sent through [Forminit](https://forminit.com) (no backend)
- **i18n EN / ES** — context-based language toggle in english and spanish, persisted in the UI
- **Claymorphism UI** — soft shadows, rounded cards, 3D icons (cake, balloons, ribbons)
- **Mobile-first** — bottom nav, large tap targets, safe-area padding

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Bundler | Vite 8 |
| Runtime | Bun |
| Styling | Tailwind CSS 3.4 + shadcn/ui |
| Motion | Framer Motion, react-confetti |
| Routing | react-router-dom 7 |
| Forms | Forminit (static, no server) |
| Icons | lucide-react + custom 3D assets |
| Deploy | Netlify (`netlify.toml` included) |

---

## Project structure

```
src/
├── assets/images/     # 3D icons + story placeholders (s1–s5)
├── components/
│   ├── Letter.tsx     # birthday letter modal
│   ├── layout/        # bottom navbar
│   ├── stories/       # progress bars
│   └── UI/            # Button, Card, ClayCard, Confetti, inputs
├── hooks/             # useI18n, useWindowSize
├── i18n/              # en.json, es.json, I18nContext
├── pages/
│   ├── Home.tsx       # landing + letter CTA
│   ├── Stories.tsx    # /our-moments
│   ├── Message.tsx    # /send-message
│   └── NotFound.tsx
└── App.tsx            # routes
```

---

## Getting started

### Prerequisites

- [Bun](https://bun.sh) 1.2+
- A [Forminit](https://forminit.com) form ID (optional until you wire the wish form)

### Install

```bash
git clone https://github.com/Omega-Hopkin/SimpleBirthdayWebApp.git
cd SimpleBirthdayWebApp
bun install
```

### Run

```bash
bun run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
bun run build
bun run preview
```

---

## Make it yours

This repo is a template. A few edits turn it into someone else's birthday.

### 1. Name, date, letter

Edit `src/i18n/en.json` and `src/i18n/es.json`:

- `home.personName` — the name in the aurora heading
- `home.date` — the subtitle under the title
- `letter.*` — title, three paragraphs, and signature
- `common.author` — footer name

The document title lives in `index.html`.

### 2. Photos

Replace the five placeholders:

```
src/assets/images/s1.webp
src/assets/images/s2.webp
src/assets/images/s3.webp
src/assets/images/s4.webp
src/assets/images/s5.webp
```

9:16 portraits work best in Stories. The generic 3D icons (balloons, cake, ribbons, camera) can stay.

### 3. Wish form

In `src/pages/Message.tsx`, replace:

```ts
const FORM_ID = 'YOUR_FORMINIT_ID'
```

with your Forminit form ID. Until you do, submissions will not go anywhere — that is intentional.

### 4. Footer link

The X / Twitter button in `src/pages/Home.tsx` points at `@Omega_Hopkin`. Change the URL and label to yours, or remove the block.

---

## Deployment

The included `netlify.toml` builds with Bun and publishes `dist/`.

1. Push this repository to GitHub
2. In [Netlify](https://www.netlify.com/), import the project
3. Build command: `bun run build` · publish directory: `dist`
4. Deploy

Vercel works the same way: framework preset Vite, output `dist`.

---

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — confetti, letter, cards |
| `/our-moments` | Stories reel |
| `/send-message` | Wish form |
| `*` | Clay 404 |

---

## Inspiration & Design

This project draws from two distinct sources: a visual mood and a prototyping tool.

### 🎨 Visual inspiration

The claymorphism aesthetic—soft shadows, rounded volumes, tactile surfaces—was inspired by UI explorations like this one:

![Claymorphism inspiration](docs/screenshots/inspiration.png)

The goal was to capture that same warmth and handmade feel, but adapted for a celebration context: gentler, more intimate, less product-oriented.

### 🛠️ Early prototyping with Stitch

Before writing any code, early UI layouts were explored with [Google Stitch](https://stitch.withgoogle.com/) to quickly generate component ideas and page structures. Those prototypes were then refined, softened, and made more personal in the final design.

### Design references

- Soft UI / Neumorphism trends (2020-2024)
- Instagram Stories interaction patterns
- Handwritten typography (Caveat, Pacifico)
- 3D icon libraries (custom + open-source assets)

---

## A note on tone

This website was created for a dear Twitter moot on her birthday.
The public version is anonymous on purpose: the architecture, the motion, and the clay language are the point. The name, the letter, and the photos are yours to fill.

---

**Made with ❤️ by [Omega](https://x.com/Omega_Hopkin)**

*Celebrate someone special — briefly, and with care.*
