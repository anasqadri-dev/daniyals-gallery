# Daniyal's Gallery

> A premium, cinematic wedding photography studio website — built as a freelance client project for Daniyal's Gallery, a Sukkur-based wedding photography and films studio.

**Live site:** [Click Me](https://daniyals-gallery.vercel.app/)

**Studio Instagram:** [@daniyals_gallery](https://www.instagram.com/daniyals_gallery/)

---

## Overview

Daniyal's Gallery is a single-page marketing site for a wedding photography and cinematography studio. It's built for speed, a premium dark aesthetic, and direct WhatsApp-driven client inquiries — no booking backend, no CMS, just a fast static-first Next.js site with all content managed in code.

## Features

- **Cinematic black & white hero** — full-bleed landscape hero image with a CSS grayscale filter, animated title reveal
- **Featured portfolio grid** — masonry-style photo grid with a lightbox viewer, linking out to the studio's Instagram for the full body of work
- **Bullet-style services & "Why Choose Us"** — compact, scan-friendly lists instead of heavy card grids, keeping the page short
- **WhatsApp-first booking** — floating WhatsApp button + pre-filled inquiry message throughout the site, no contact form backend needed
- **Testimonials carousel** and **FAQ accordion**
- **Fully responsive** — mobile-first layout with a slide-out nav menu
- **SEO-ready** — Open Graph + Twitter Card metadata, sitemap, robots.txt

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Lightbox | [yet-another-react-lightbox](https://yet-another-react-lightbox.com/) |
| Fonts | Cormorant Garamond (serif) + Inter (sans), via `next/font` |

## Getting Started

### Prerequisites

- Node.js 18.18+ (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/anasqadri-dev/daniyals-gallery.git
cd daniyals-gallery
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```
daniyals-gallery/
├── app/
│   ├── globals.css        # Tailwind v4 theme + base styles
│   ├── icon.png            # favicon
│   ├── layout.tsx          # root layout, fonts, metadata
│   └── page.tsx             # homepage — composes all sections
├── components/
│   ├── layout/              # Navbar, Footer
│   ├── sections/            # Hero, FeaturedPortfolio, Services, About,
│   │                         # WhyChooseUs, Testimonials, FAQ, Contact
│   └── ui/                  # FloatingWhatsApp, WatermarkBadge
├── public/
│   ├── images/               # hero.webp + numbered portfolio photos (1–9)
│   ├── robots.txt
│   └── sitemap.xml
└── next.config.ts
```

## Credits

Designed & built by [**Anas Qadri**](https://www.anasqadri-dev.me/) — full-stack software engineer.

## License

This is a commissioned client project. The code structure is shared for portfolio/reference purposes; studio branding, copy, and imagery belong to Daniyal's Gallery and are not licensed for reuse.
