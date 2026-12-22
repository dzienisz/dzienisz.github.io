<script setup lang="ts">
usePageSeo({
  title: 'Talks - Kamil Dzieniszewski',
  description: 'Talks, panels, podcasts and live streams by Kamil Dzieniszewski about frontend engineering, architecture and hackathons.',
  ogDescription: 'Talks, panels, podcasts and live streams about frontend engineering, architecture and hackathons.',
  path: '/talks',
})
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Talks and conversations</p>
      <h1>Frontend lessons are easier to share when they came from shipping.</h1>
      <p class="lead">
        Conference talks, panels, podcasts and live streams about frontend releases, microfrontends, architecture and hackathons.
      </p>
    </div>
    <div class="hero-media is-landscape">
      <img src="/photos/daftcode-presentation.jpeg" alt="Kamil presenting at Daftcode" width="480" height="319" fetchpriority="high">
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Featured</h2>
      <p class="section-intro">A small archive of public sessions and conversations.</p>
    </div>

    <div class="grid two">
      <a class="card talk-card" href="https://www.youtube.com/watch?v=Upx7VcqXH-M" target="_blank" rel="noopener">
        <img src="https://img.youtube.com/vi/Upx7VcqXH-M/hqdefault.jpg" alt="Release na proda z punktu widzenia frontend" lang="pl" width="480" height="360" loading="lazy" decoding="async">
        <span class="card-meta">DDDDays / Better Dev Club / 2024</span>
        <h3 lang="pl">Release na proda z punktu widzenia frontend</h3>
        <p lang="pl">Kluczowe aspekty wdrażania aplikacji frontendowych: optymalizacja, najczęstsze błędy, narzędzia i dobre praktyki.</p>
        <div class="tags">
          <span class="tag">Talk</span>
          <span class="tag">Frontend</span>
          <span class="tag">DevOps</span>
        </div>
        <span class="link-row">youtube.com</span>
      </a>

      <a class="card talk-card" href="https://www.youtube.com/watch?v=vRqR06oCc_I" target="_blank" rel="noopener">
        <img src="https://img.youtube.com/vi/vRqR06oCc_I/hqdefault.jpg" alt="Microfrontends in Mobile" width="480" height="360" loading="lazy" decoding="async">
        <span class="card-meta">JS Poland / 2022</span>
        <h3>Microfrontends in Mobile</h3>
        <p>Microfrontend architecture applied to mobile development and multi-team product delivery.</p>
        <div class="tags">
          <span class="tag">Talk</span>
          <span class="tag">Microfrontends</span>
          <span class="tag">Mobile</span>
        </div>
        <span class="link-row">youtube.com</span>
      </a>

      <a class="card talk-card" href="https://www.youtube.com/watch?v=JmkDXeIDG9A" target="_blank" rel="noopener">
        <img src="https://img.youtube.com/vi/JmkDXeIDG9A/hqdefault.jpg" alt="Front-end Discussion Panel" width="480" height="360" loading="lazy" decoding="async">
        <span class="card-meta">BEC Tech Academy / 2022</span>
        <h3>Front-end Discussion Panel</h3>
        <p>Panel discussion with Luca Mezzalira, Manfred Steyer and Sebastian Gos about microfrontends, architecture and the future of the web.</p>
        <div class="tags">
          <span class="tag">Panel</span>
          <span class="tag">Architecture</span>
        </div>
        <span class="link-row">youtube.com</span>
      </a>

      <a class="card talk-card" href="https://www.youtube.com/watch?v=M9SeBKc2xZk" target="_blank" rel="noopener">
        <img src="https://img.youtube.com/vi/M9SeBKc2xZk/hqdefault.jpg" alt="Wyjazd na Hackathon" lang="pl" width="480" height="360" loading="lazy" decoding="async">
        <span class="card-meta">Live / 2020</span>
        <h3 lang="pl">Wyjazd na Hackathon</h3>
        <p lang="pl">Live rozmowa o hackathonach: czym są, dlaczego warto, jak się przygotować i jakich błędów unikać.</p>
        <div class="tags">
          <span class="tag">Podcast</span>
          <span class="tag">Hackathon</span>
          <span class="tag">Polish</span>
        </div>
        <span class="link-row">youtube.com</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>Open to speaking</h2>
        <p>Meetups, podcasts and panels on frontend releases, Chrome extensions and AI-assisted development. Happy to talk in Polish or English.</p>
      </div>
      <a
        class="button"
        href="mailto:kamil.dzieniszewski@gmail.com?subject=Talk%20invitation"
        data-umami-event="contact-click"
        data-umami-event-method="email"
        data-umami-event-placement="callout"
        data-umami-event-page="talks"
      >Invite me</a>
    </div>
  </section>
</template>

<style scoped>
.talk-card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
  object-fit: cover;
}

.talk-card {
  min-height: 0;
}
</style>
