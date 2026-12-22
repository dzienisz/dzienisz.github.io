<script setup lang="ts">
usePageSeo({
  title: 'Selected Work - Kamil Dzieniszewski',
  description: 'Selected frontend, AI and community work by Kamil Dzieniszewski.',
  path: '/projects',
})
</script>

<template>
  <section class="hero hero-simple">
    <p class="eyebrow">Selected work</p>
    <h1>A short list of things that explain the direction.</h1>
    <p class="lead">Chrome extensions I built and maintain, plus the AI-native development and community work around them.</p>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Apps</h2>
      <p class="section-intro">Side projects you can use today.</p>
    </div>
    <div class="grid">
      <NuxtLink
        class="card"
        to="/zabkomapka"
        data-umami-event="zabkomapka-page"
        data-umami-event-page="projects"
      >
        <span class="badge active">Web + Android</span>
        <h3>
          <img class="ext-icon" src="/icons/zabkomapka.svg" alt="" width="24" height="24">
          Żabkomapka
        </h3>
        <p>Map of all 13,600+ Żabka stores in Poland. Check off visits, track walks with GPS, complete Warsaw districts and share a map with friends.</p>
        <div class="tags">
          <span class="tag">PWA</span>
          <span class="tag">Capacitor</span>
          <span class="tag">Leaflet</span>
        </div>
        <span class="link-row">Learn more</span>
      </NuxtLink>

      <NuxtLink
        class="card"
        to="/zureq-shopper"
        data-umami-event="zureq-shopper-page"
        data-umami-event-page="projects"
      >
        <span class="badge active">iPhone + Chrome + Firefox</span>
        <h3>
          <img class="ext-icon" src="/icons/zureq-shopper.jpg" alt="" width="24" height="24">
          ZUREQ Shopper
        </h3>
        <p>Search 13,000+ independent online shops in your own words, check live prices and stock, watch prices and open the shop's own checkout.</p>
        <div class="tags">
          <span class="tag">SwiftUI</span>
          <span class="tag">Chrome Extension</span>
          <span class="tag">AI commerce</span>
        </div>
        <span class="link-row">Learn more</span>
      </NuxtLink>

      <a
        class="card"
        href="https://zielone-sciezki.vercel.app/?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=projects"
        data-umami-event="zielone-sciezki-click"
        data-umami-event-page="projects"
        target="_blank"
        rel="noopener"
      >
        <span class="badge active">Web · prototype</span>
        <h3>
          <img class="ext-icon" src="/icons/zielone-sciezki.svg" alt="" width="24" height="24">
          <span lang="pl">Zielone ścieżki</span>
        </h3>
        <p>Heat-aware routes for Warsaw: the shadiest bike paths, transit transfers where you wait in the shade and car parks at risk under trees during storm alerts. Building shadows for any day and hour across Poland.</p>
        <div class="tags">
          <span class="tag">Leaflet</span>
          <span class="tag">OpenStreetMap</span>
          <span class="tag">Vercel</span>
        </div>
        <span class="link-row">Open the app</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Chrome extensions</h2>
      <p class="section-intro">Small tools I built and published on the Chrome Web Store.</p>
    </div>
    <!-- Stats rule: show a user count only at 100+. Below that, the badge says "new". -->
    <div class="grid">
      <a
        class="card"
        href="https://chromewebstore.google.com/detail/csr-vs-ssr-detector/fhiopdjeekafnhmfbcfoolhejdgjpkgg?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=projects"
        data-umami-event="cws-click"
        data-umami-event-extension="csr-vs-ssr-detector"
        data-umami-event-page="projects"
        target="_blank"
        rel="noopener"
      >
        <span class="badge active">1,000+ users</span>
        <h3>
          <img class="ext-icon" src="/icons/csr-vs-ssr-detector.jpg" alt="" width="24" height="24">
          CSR vs SSR Detector
        </h3>
        <p>Detects whether a webpage uses Server-Side Rendering or Client-Side Rendering. Badge on icon, history, anonymous data opt-in.</p>
        <div class="tags">
          <span class="tag">Chrome Extension</span>
          <span class="tag">DevTools</span>
          <span class="tag">★ 4.7</span>
        </div>
        <span class="link-row">Chrome Web Store</span>
      </a>

      <a
        class="card"
        href="https://chromewebstore.google.com/detail/youtube-overlay-opacity-c/dcmmcbdcbpaoefhnlogalnfnnmjolfbh?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=projects"
        data-umami-event="cws-click"
        data-umami-event-extension="youtube-overlay-opacity-c"
        data-umami-event-page="projects"
        target="_blank"
        rel="noopener"
      >
        <span class="badge active">400+ users</span>
        <h3>
          <img class="ext-icon" src="/icons/youtube-controls.jpg" alt="" width="24" height="24">
          YouTube Overlay Opacity Controller
        </h3>
        <p>Controls opacity of YouTube player overlays and adds black backgrounds to transparent controls for better visibility.</p>
        <div class="tags">
          <span class="tag">Chrome Extension</span>
          <span class="tag">YouTube</span>
          <span class="tag">★ 4.8</span>
        </div>
        <span class="link-row">Chrome Web Store</span>
      </a>

      <a
        class="card"
        href="https://chromewebstore.google.com/detail/comment-vibe/kibcnjcipaofjlbbnjdjaobbkoajiejp?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=projects"
        data-umami-event="cws-click"
        data-umami-event-extension="comment-vibe"
        data-umami-event-page="projects"
        target="_blank"
        rel="noopener"
      >
        <span class="badge active">new</span>
        <h3>
          <img class="ext-icon" src="/icons/comment-vibe.jpg" alt="" width="24" height="24">
          Comment Vibe
        </h3>
        <p>Analyses the vibe of comments on a page. Detects sentiment and tone across comment sections.</p>
        <div class="tags">
          <span class="tag">Chrome Extension</span>
          <span class="tag">AI</span>
          <span class="tag">★ 5</span>
        </div>
        <span class="link-row">Chrome Web Store</span>
      </a>

      <a
        class="card"
        href="https://chromewebstore.google.com/detail/zureq-shopper/lgmpclicbbpjabhihbmpjdokopeiofpj?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=projects"
        data-umami-event="cws-click"
        data-umami-event-extension="zureq-shopper"
        data-umami-event-page="projects"
        target="_blank"
        rel="noopener"
      >
        <span class="badge active">new</span>
        <h3>
          <img class="ext-icon" src="/icons/zureq-shopper.jpg" alt="" width="24" height="24">
          ZUREQ Shopper
        </h3>
        <p>Searches 13,000+ independent shops on the ZUREQ network, compares markets and builds ready-to-pay cart links. Listed on zureq.io as an independent-developer project.</p>
        <div class="tags">
          <span class="tag">Chrome Extension</span>
          <span class="tag">AI commerce</span>
          <span class="tag">★ 5</span>
        </div>
        <span class="link-row">Chrome Web Store</span>
      </a>

      <NuxtLink
        class="card"
        to="/tubepulse"
        data-umami-event="tubepulse-page"
        data-umami-event-page="projects"
      >
        <span class="badge active">new</span>
        <h3>
          <img class="ext-icon" src="/icons/tubepulse.svg" alt="" width="24" height="24">
          TubePulse
        </h3>
        <p>Live YouTube video telemetry, dislike ratio, finish-time clock, 16-week watch heatmap, Wrapped PNG cards and Side Panel — 100% local.</p>
        <div class="tags">
          <span class="tag">Chrome Extension</span>
          <span class="tag">YouTube</span>
          <span class="tag">Analytics</span>
        </div>
        <span class="link-row">Learn more</span>
      </NuxtLink>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Community and AI</h2>
    </div>
    <div class="media-grid">
      <NuxtLink class="media-card" to="/ai">
        <img src="/photos/google-for-startups.jpeg" alt="Kamil speaking at Google for Startups" width="480" height="320" loading="lazy" decoding="async">
        <div class="media-copy">
          <span class="tagline">AI practice</span>
          <h3>AI Devs, RAG and agents</h3>
          <p>Hands-on AI development: LLM APIs, retrieval workflows, structured outputs and agent tooling.</p>
        </div>
      </NuxtLink>

      <a
        class="media-card"
        href="https://windsurf.com/refer?referral_code=b506a23128"
        data-umami-event="referral-click"
        data-umami-event-page="projects"
        target="_blank"
        rel="sponsored noopener"
      >
        <img
          src="/photos/devin-ambassador.webp"
          srcset="/photos/devin-ambassador-960.webp 960w, /photos/devin-ambassador.webp 1600w"
          sizes="168px"
          alt="Devin (formerly Windsurf) Ambassador meetup"
          width="1600"
          height="1200"
          loading="lazy"
          decoding="async"
        >
        <div class="media-copy">
          <span class="tagline">Developer tools</span>
          <h3>Devin Ambassador</h3>
          <p>Formerly Windsurf. Organizing Warsaw meetups and helping developers use AI coding tools in real work. Opens my referral link.</p>
        </div>
      </a>

      <a class="media-card" href="https://meetjs.pl" target="_blank" rel="noopener">
        <img src="/photos/meetjs-warszawa.jpeg" alt="meet.js Warsaw event" width="480" height="320" loading="lazy" decoding="async">
        <div class="media-copy">
          <span class="tagline">Community</span>
          <h3>meet.js</h3>
          <p>Co-organizer of one of Poland's longest-running frontend communities.</p>
        </div>
      </a>

      <NuxtLink class="media-card" to="/talks">
        <img src="/photos/daftcode-presentation.jpeg" alt="Kamil presenting at Daftcode" width="480" height="319" loading="lazy" decoding="async">
        <div class="media-copy">
          <span class="tagline">Speaking</span>
          <h3>Frontend talks</h3>
          <p>Talks and panels on releases, architecture, microfrontends and hackathons.</p>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
