<script setup lang="ts">
usePageSeo({
  title: 'Gallery - Kamil Dzieniszewski',
  description: 'Photo gallery from hackathons, talks, community events and hardware projects by Kamil Dzieniszewski.',
  ogDescription: 'Photos from hackathons, talks, community events and hardware projects.',
  path: '/gallery',
})
</script>

<template>
  <section class="hero hero-simple">
    <p class="eyebrow">Gallery</p>
    <h1>Hackathons, talks, meetups and things built by hand.</h1>
    <p class="lead">
      A small visual archive from community events, public speaking, hackathons, robotics and 3D printing.
    </p>
  </section>

  <section class="section">
    <div class="photo-grid">
      <article class="photo-card">
        <img
          src="/photos/devin-ambassador.webp"
          srcset="/photos/devin-ambassador-960.webp 960w, /photos/devin-ambassador.webp 1600w"
          sizes="(max-width: 920px) 100vw, 360px"
          alt="Devin (formerly Windsurf) Ambassador"
          width="1600"
          height="1200"
          loading="lazy"
          decoding="async"
        >
        <div class="caption"><strong>Devin Ambassador (formerly Windsurf)</strong><span>AI developer tools / 2025</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/bank-pekao-hackathon.webp" alt="Bank Pekao Hackathon" width="1478" height="1108" loading="lazy" decoding="async">
        <div class="caption"><strong>Bank Pekao Hackathon</strong><span>Hackathon</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/hack-yeah-2018.jpeg" alt="Hack Yeah 2018" width="480" height="311" loading="lazy" decoding="async">
        <div class="caption"><strong>Hack Yeah 2018</strong><span>Hackathon / 2018</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/google-for-startups.jpeg" alt="Google for Startups" width="480" height="320" loading="lazy" decoding="async">
        <div class="caption"><strong>Google for Startups</strong><span>Warsaw</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/meetjs-warszawa.jpeg" alt="meet.js Warszawa" width="480" height="320" loading="lazy" decoding="async">
        <div class="caption"><strong>meet.js Warszawa</strong><span>Community</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/warsawjs-seo-w-spa.jpeg" alt="WarsawJS SEO w SPA" width="480" height="320" loading="lazy" decoding="async">
        <div class="caption"><strong>WarsawJS - SEO w SPA</strong><span>Talk / 2017</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/daftcode-presentation.jpeg" alt="Daftcode presentation" width="480" height="319" loading="lazy" decoding="async">
        <div class="caption"><strong>Daftcode presentation</strong><span>Daft Academy &amp; product talks / 2018–2019</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/robot-kichero.webp" alt="Kichero minisumo robot" width="1600" height="1200" loading="lazy" decoding="async">
        <div class="caption"><strong>Kichero</strong><span>Autonomous minisumo robot built by hand / 2009</span></div>
      </article>

      <article class="photo-card">
        <img src="/photos/steve-wozniak.webp" alt="Meeting Steve Wozniak" width="1170" height="1560" loading="lazy" decoding="async">
        <div class="caption"><strong>Meeting Steve Wozniak</strong><span>Apple co-founder visit in Warsaw</span></div>
      </article>
    </div>
  </section>
</template>
