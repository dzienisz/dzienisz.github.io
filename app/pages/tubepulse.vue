<script setup lang="ts">
usePageSeo({
  title: 'TubePulse - YouTube Stats, Live Telemetry & Wrapped',
  description:
    'TubePulse for Chrome: live YouTube video health, dislike ratio, finish-time clock, playback-speed time saved, 16-week heatmap, Wrapped PNG cards and Side Panel — 100% local.',
  ogDescription:
    'Live YouTube telemetry, dislike ratio, playback-speed time saved and local watch analytics with Wrapped PNG cards.',
  path: '/tubepulse',
  ogImage: 'https://dzienko.dev/photos/tubepulse/dashboard.png',
  ogImageWidth: 1280,
  ogImageHeight: 800,
  ogImageAlt: 'TubePulse analytics dashboard',
  favicon: { href: '/icons/tubepulse.svg', type: 'image/svg+xml' },
})
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Free Chrome extension · Manifest V3</p>
      <h1 class="app-title">
        <img src="/icons/tubepulse.svg" alt="" width="56" height="56">
        TubePulse
      </h1>
      <p class="lead">Live YouTube &amp; YouTube Music telemetry, dislike ratios, playback-speed time saved and personal watch analytics with shareable Wrapped PNG cards — 100% local.</p>
      <div class="actions">
        <a
          class="button"
          href="https://chromewebstore.google.com/detail/tubepulse/hmafjlkbcklombchdmciohhcfkpmbeon?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=tubepulse"
          data-umami-event="cws-click"
          data-umami-event-extension="tubepulse"
          data-umami-event-page="tubepulse"
          target="_blank"
          rel="noopener"
        >Add to Chrome</a>
        <a class="button secondary" href="#promo">Watch promo</a>
      </div>
      <p class="fine">Free Chrome extension (Manifest V3). Available in 12 languages (EN, PL, ES, PT-BR, DE, FR, IT, JA, KO, ZH, HI, ID). Zero API keys; watch history stays locally in your browser.</p>
    </div>
    <div id="promo" class="hero-media video-box">
      <video controls playsinline preload="metadata" poster="/photos/tubepulse/dashboard.png">
        <source src="/photos/tubepulse/promo.mp4" type="video/mp4">
      </video>
    </div>
  </section>

  <section id="features" class="section">
    <div class="section-head">
      <h2>What it does</h2>
      <p class="section-intro">Creator-grade video intelligence meets personal watch-time analytics in one extension.</p>
    </div>
    <div class="grid">
      <div class="card">
        <h3>⚡ YouTube &amp; YT Music overlay</h3>
        <p>Clean Shadow DOM telemetry card injected on both YouTube and YouTube Music without breaking layout or stealing focus.</p>
      </div>
      <div class="card">
        <h3>⏱️ Finish time &amp; speed savings</h3>
        <p>Shows exact clock finish time (<code>Finishes at HH:MM</code>), 1-click <code>1x–2x</code> speed pills and cumulative time saved.</p>
      </div>
      <div class="card">
        <h3>📊 Video health &amp; dislike ratio</h3>
        <p>Instant <code>S+</code> to <code>C</code> health grade, engagement rate, views/day velocity and optional Return YouTube Dislike approval bar.</p>
      </div>
      <div class="card">
        <h3>🔥 Heatmap &amp; chronotype</h3>
        <p>16-week activity heatmap, 24-hour watching chronotype, Long-form vs Shorts split, streaks and Continue Watching resume links.</p>
      </div>
      <div class="card">
        <h3>🎨 Wrapped PNG studio</h3>
        <p>Generates 1080×1350 TubePulse Wrapped summary cards locally as PNG images, plus full JSON backup export and import.</p>
      </div>
      <div class="card">
        <h3>🧩 Chrome Side Panel</h3>
        <p>Docked Live and Today companion tabs alongside YouTube, modularly prepared for future TubePulse Lounge rooms.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>How it looks</h2>
    </div>
    <div class="shots">
      <figure>
        <img src="/photos/tubepulse/dashboard.png" alt="TubePulse analytics dashboard with 16-week heatmap and chronotype" width="1280" height="800" loading="lazy" decoding="async">
        <figcaption>Analytics Dashboard</figcaption>
      </figure>
      <figure>
        <img src="/photos/tubepulse/overlay.png" alt="TubePulse Shadow DOM overlay on a YouTube watch page" width="1280" height="800" loading="lazy" decoding="async">
        <figcaption>On-Page Telemetry Overlay</figcaption>
      </figure>
      <figure>
        <img src="/photos/tubepulse/wrapped.png" alt="TubePulse Wrapped PNG card studio and Chrome Side Panel" width="1280" height="800" loading="lazy" decoding="async">
        <figcaption>Wrapped Card &amp; Side Panel</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>Try it</h2>
        <p>Runs 100% locally in Chrome with zero analytics servers and zero API keys. Export or clear your watch history anytime.</p>
      </div>
      <div class="actions">
        <a
          class="button"
          href="https://chromewebstore.google.com/detail/tubepulse/hmafjlkbcklombchdmciohhcfkpmbeon?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=tubepulse"
          data-umami-event="cws-click"
          data-umami-event-extension="tubepulse"
          data-umami-event-page="tubepulse"
          target="_blank"
          rel="noopener"
        >Add to Chrome</a>
      </div>
    </div>
    <p class="fine">
      <a href="https://github.com/dzienisz/tubepulse" target="_blank" rel="noopener">Source on GitHub</a> ·
      <NuxtLink to="/tubepulse-privacy">Privacy policy</NuxtLink>
    </p>
  </section>
</template>

<style scoped>
.app-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.app-title img {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.85rem;
}

.hero-media.video-box {
  display: grid;
  place-items: center;
  padding: 1rem;
  background: var(--green-soft);
  border-radius: var(--radius-lg);
}

.hero-media.video-box video {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-md, 12px);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  background: #090a0f;
}

.shots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.shots figure {
  margin: 0;
}

.shots img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
}

.shots figcaption {
  margin-top: 0.6rem;
  color: var(--muted);
  font-size: 0.875rem;
  text-align: center;
}

.fine {
  color: var(--muted);
  font-size: 0.875rem;
}

@media (max-width: 920px) {
  .shots {
    grid-template-columns: 1fr;
  }
}
</style>
