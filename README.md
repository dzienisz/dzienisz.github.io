# dzienko.dev

Personal website of [Kamil Dzieniszewski](https://dzienko.dev) — Senior/Lead Frontend Developer and AI-native developer based in Warsaw.

## About

A clean Nuxt portfolio focused on frontend product engineering, AI-native development, public work, talks, and community activity.

The previous browser-based terminal portfolio lives on as an easter egg at `/terminal.html` (linked as `>_` in the homepage footer). The original version is also preserved on the `backup/current-terminal-vibe-2026-05-30` branch.

## Stack

- [Nuxt 4](https://nuxt.com) (Vue 3 + TypeScript + SSR)
- CSS custom properties + self-hosted variable fonts
- [Umami](https://umami.is) for analytics
- Hosted on [Vercel](https://vercel.com)

## Structure

```
nuxt.config.ts               # Nuxt config, head metadata, legacy .html redirects
app/
  app.vue                    # Root app shell
  error.vue                  # 404 / error page
  assets/css/site.css        # Shared design system and tokens
  components/
    SiteHeader.vue           # Top navigation bar
    SiteFooter.vue           # Footer with easter-egg links
    CsrSsrDemo.vue           # Interactive CSR vs SSR Detector preview
  composables/
    usePageSeo.ts            # Shared head, canonical, OG & Twitter metadata helper
  layouts/
    default.vue              # Page wrapper with skip link, header & footer
  pages/
    index.vue                # Homepage
    projects.vue             # Apps, Chrome extensions, community & AI
    ai.vue                   # AI profile and certifications
    stack.vue                # Daily tools, frameworks and workflow stack
    talks.vue                # Talks, panels, podcasts, live streams
    gallery.vue              # Photo gallery
    tubepulse.vue            # TubePulse showcase
    tubepulse-privacy.vue    # TubePulse privacy policy
    zabkomapka.vue           # Żabkomapka showcase
    zureq-shopper.vue        # ZUREQ Shopper showcase
    donut.vue                # Easter egg: ASCII donut
public/
  terminal.html              # Easter egg: the old terminal portfolio
  terminal.js                # Terminal logic
  fonts/                     # Self-hosted Inter & Bricolage Grotesque woff2
  icons/                     # Extension & app icons
  photos/                    # Photos and app screenshots
  downloads/                 # Android APK builds
  cv.pdf
  favicon.svg
  og-image.svg / og-image.png
  robots.txt
  sitemap.xml
terminal.test.js             # Terminal logic tests
```

## Conventions

- **Extension stats:** show a user count only at 100+. Below that, show "new"/"Newest" and the rating. The weekly stats update should follow the same rule.
- **Analytics events (Umami):** `cws-click`, `csr-demo`, `contact-click` (method: email/linkedin), `cv-click`, `social-click`, `referral-click`, `stack-click`, `zielone-sciezki-click`.
- **Social preview:** edit `public/og-image.svg`, then re-render `public/og-image.png` at 1200x630 with Inter loaded from `public/fonts/`.

## Running locally

```bash
npm install
npm run dev
```

## Build & Tests

```bash
npm run build
npm test
```

## Contact

[kamil.dzieniszewski@gmail.com](mailto:kamil.dzieniszewski@gmail.com)  
[linkedin.com/in/dzieniszewski](https://www.linkedin.com/in/dzieniszewski/)
