<script setup lang="ts">
const personJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kamil Dzieniszewski',
  jobTitle: 'Senior/Lead Frontend Developer',
  url: 'https://dzienko.dev',
  image: 'https://dzienko.dev/photos/devin-ambassador.webp',
  email: 'kamil.dzieniszewski@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Warsaw',
    addressCountry: 'PL',
  },
  sameAs: [
    'https://www.linkedin.com/in/dzieniszewski/',
    'https://x.com/dzienko',
    'https://github.com/dzienisz',
  ],
  knowsAbout: [
    'React',
    'TypeScript',
    'Next.js',
    'Frontend Architecture',
    'Chrome Extensions',
    'LLM APIs',
    'RAG',
    'AI Agents',
    'Developer Communities',
  ],
  description:
    'Frontend lead based in Warsaw, Poland. Leads React and TypeScript teams, builds LLM features into products and publishes Chrome extensions.',
})

usePageSeo({
  title: 'Kamil Dzieniszewski - Frontend Lead, React & TypeScript',
  description:
    'Frontend lead in Warsaw with 12+ years of experience. I lead React and TypeScript teams, build LLM features into products and publish Chrome extensions used by 1,400+ people.',
  ogDescription:
    'Frontend lead who ships the tools developers keep open. 12+ years in React & TypeScript, AI-native workflows and Chrome extensions with 1,400+ users.',
  path: '/',
  ogType: 'profile',
  robots: 'index, follow',
  extraMeta: [
    { name: 'author', content: 'Kamil Dzieniszewski' },
    {
      name: 'keywords',
      content:
        'Kamil Dzieniszewski, frontend lead, frontend developer, React, TypeScript, Next.js, Chrome extensions, LLM, Warsaw, meet.js',
    },
    { property: 'profile:first_name', content: 'Kamil' },
    { property: 'profile:last_name', content: 'Dzieniszewski' },
  ],
  extraScripts: [
    {
      type: 'application/ld+json',
      innerHTML: personJsonLd,
    },
  ],
})
</script>

<template>
  <section class="hero">
    <div>
      <h1>Frontend lead who ships the tools developers keep open.</h1>
      <p class="lead">
        12+ years leading React and TypeScript teams in Warsaw, building AI-native workflows into products, and shipping Chrome extensions used by 1,400+ people. I also co-organize meet.js.
      </p>
      <div class="actions">
        <a
          class="button"
          href="mailto:kamil.dzieniszewski@gmail.com"
          data-umami-event="contact-click"
          data-umami-event-method="email"
          data-umami-event-placement="hero"
          data-umami-event-page="home"
        >Email me</a>
        <a class="button secondary" href="#extensions">See the extensions</a>
      </div>
    </div>
    <div class="hero-media">
      <img
        src="/photos/devin-ambassador.webp"
        srcset="/photos/devin-ambassador-960.webp 960w, /photos/devin-ambassador.webp 1600w"
        sizes="(max-width: 920px) 100vw, 480px"
        alt="Kamil Dzieniszewski speaking at a Devin (formerly Windsurf) community meetup in Warsaw"
        width="1600"
        height="1200"
        fetchpriority="high"
      >
    </div>
  </section>

  <section id="extensions" class="section">
    <div class="section-head">
      <h2>Chrome extensions</h2>
      <p class="section-intro">
        Small, focused tools published on the Chrome Web Store.
        <NuxtLink to="/projects">All work</NuxtLink>
      </p>
    </div>
    <!-- Stats rule: show a user count only at 100+. Below that, show "Newest"/"New" and the rating. -->
    <div class="bento">
      <article class="ext featured">
        <h3>
          <img class="ext-icon" src="/icons/csr-vs-ssr-detector.jpg" alt="" width="40" height="40">
          <a
            href="https://chromewebstore.google.com/detail/csr-vs-ssr-detector/fhiopdjeekafnhmfbcfoolhejdgjpkgg?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=home"
            data-umami-event="cws-click"
            data-umami-event-extension="csr-vs-ssr-detector"
            data-umami-event-page="home"
            target="_blank"
            rel="noopener"
          >CSR vs SSR Detector</a>
        </h3>
        <p>Shows whether a page is server- or client-rendered, right on the toolbar icon. Keeps a history of the sites you checked.</p>

        <CsrSsrDemo />

        <div class="ext-footer">
          <div class="big-number">1,000+<span>users, rated 4.7</span></div>
          <a
            class="button"
            href="https://chromewebstore.google.com/detail/csr-vs-ssr-detector/fhiopdjeekafnhmfbcfoolhejdgjpkgg?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=home"
            data-umami-event="cws-click"
            data-umami-event-extension="csr-vs-ssr-detector"
            data-umami-event-page="home"
            target="_blank"
            rel="noopener"
          >Add to Chrome</a>
        </div>
      </article>

      <a
        class="ext"
        href="https://chromewebstore.google.com/detail/youtube-overlay-opacity-c/dcmmcbdcbpaoefhnlogalnfnnmjolfbh?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=home"
        data-umami-event="cws-click"
        data-umami-event-extension="youtube-overlay-opacity-c"
        data-umami-event-page="home"
        target="_blank"
        rel="noopener"
      >
        <h3>
          <img class="ext-icon" src="/icons/youtube-controls.jpg" alt="" width="24" height="24">
          YouTube Overlay Opacity
        </h3>
        <p>Makes YouTube's translucent player controls readable over bright video.</p>
        <div class="ext-stats"><strong>400+</strong> users, rated <strong>4.8</strong></div>
      </a>

      <a
        class="ext"
        href="https://chromewebstore.google.com/detail/comment-vibe/kibcnjcipaofjlbbnjdjaobbkoajiejp?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=home"
        data-umami-event="cws-click"
        data-umami-event-extension="comment-vibe"
        data-umami-event-page="home"
        target="_blank"
        rel="noopener"
      >
        <h3>
          <img class="ext-icon" src="/icons/comment-vibe.jpg" alt="" width="24" height="24">
          Comment Vibe
        </h3>
        <p>Reads the sentiment and tone of a comment section with an LLM.</p>
        <div class="ext-stats">New, rated <strong>5.0</strong></div>
      </a>

      <NuxtLink
        class="ext"
        to="/zureq-shopper"
        data-umami-event="zureq-shopper-page"
        data-umami-event-page="home"
      >
        <h3>
          <img class="ext-icon" src="/icons/zureq-shopper.jpg" alt="" width="24" height="24">
          ZUREQ Shopper
        </h3>
        <p>Searches 13,000+ independent shops in your own words, checks live prices and builds checkout links.</p>
        <div class="ext-stats">iPhone, Chrome &amp; Firefox · rated <strong>5.0</strong></div>
      </NuxtLink>

      <NuxtLink
        class="ext"
        to="/tubepulse"
        data-umami-event="tubepulse-page"
        data-umami-event-page="home"
      >
        <h3>
          <img class="ext-icon" src="/icons/tubepulse.svg" alt="" width="24" height="24">
          TubePulse
        </h3>
        <p>Live YouTube video telemetry, dislike ratios, playback-speed time saved and local watch analytics with Wrapped PNG cards.</p>
        <div class="ext-stats"><strong>Newest</strong> · Chrome MV3</div>
      </NuxtLink>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Selected roles</h2>
      <p class="section-intro">12+ years shipping web products and leading frontend teams.</p>
    </div>
    <ul class="rows">
      <li>
        <span class="when">2025–26</span>
        <div>
          <h3>Lead Frontend Developer</h3>
          <p>Architected two Nordic iGaming platforms (spinni.com, pelaanyt.com) and pioneered AI-native workflows that doubled feature delivery speed.</p>
        </div>
        <span class="where">Playsmart.io</span>
      </li>
      <li>
        <span class="when">2025</span>
        <div>
          <h3>Developer Advocate</h3>
          <p>Redesigned developer docs and iOS/Android SDK guides, cutting support tickets by 60%, and migrated community support to Discord.</p>
        </div>
        <span class="where">Tolgee.io</span>
      </li>
      <li>
        <span class="when">2022–23</span>
        <div>
          <h3>Senior Frontend Developer</h3>
          <p>Built microfrontend architecture (Single-Spa), custom SSO and localization for a clinical-trial SaaS platform used by global pharma.</p>
        </div>
        <span class="where">Teckro</span>
      </li>
      <li>
        <span class="when">2019–22</span>
        <div>
          <h3>Frontend Chapter Lead</h3>
          <p>Led a 15+ engineer frontend organization across product teams building digital banking and ETF investment apps for Aion Bank.</p>
        </div>
        <span class="where">Vodeno</span>
      </li>
    </ul>
    <p class="rows-more">
      <a href="/cv.pdf" data-umami-event="cv-click" data-umami-event-page="home">Full CV (PDF)</a>
    </p>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Community and talks</h2>
      <p class="section-intro">Meetups I help run, and sessions I've given.</p>
    </div>
    <ul class="rows">
      <li>
        <span class="when">Now</span>
        <div>
          <h3>Devin ambassador</h3>
          <p>
            Formerly Windsurf. Organizing Warsaw meetups on AI-assisted development.
            <a
              href="https://windsurf.com/refer?referral_code=b506a23128"
              data-umami-event="referral-click"
              data-umami-event-page="home"
              target="_blank"
              rel="sponsored noopener"
            >Try Devin (my referral link)</a>
          </p>
        </div>
        <span class="where">Warsaw</span>
      </li>
      <li>
        <span class="when">Now</span>
        <div>
          <h3>
            <a href="https://meetjs.pl" target="_blank" rel="noopener">meet.js co-organizer</a>
          </h3>
          <p>One of Poland's longest-running frontend communities.</p>
        </div>
        <span class="where">Warsaw</span>
      </li>
      <li>
        <span class="when">Now</span>
        <div>
          <h3><NuxtLink to="/ai">AI Devs, RAG and agents</NuxtLink></h3>
          <p>Completed AI Devs 2, 3 and 4 — LLM APIs, retrieval, agents and evaluation.</p>
        </div>
        <span class="where">Course</span>
      </li>
      <li>
        <span class="when">2024</span>
        <div>
          <h3>
            <a href="https://www.youtube.com/watch?v=Upx7VcqXH-M" target="_blank" rel="noopener" lang="pl">
              Release na proda z punktu widzenia frontend
            </a>
          </h3>
          <p>Shipping frontend apps: optimization, common mistakes and tooling.</p>
        </div>
        <span class="where">DDDDays</span>
      </li>
      <li>
        <span class="when">2022</span>
        <div>
          <h3>
            <a href="https://www.youtube.com/watch?v=vRqR06oCc_I" target="_blank" rel="noopener">
              Microfrontends in Mobile
            </a>
          </h3>
          <p>Microfrontend architecture for multi-team mobile delivery.</p>
        </div>
        <span class="where">JS Poland</span>
      </li>
      <li>
        <span class="when">2022</span>
        <div>
          <h3>
            <a href="https://www.youtube.com/watch?v=JmkDXeIDG9A" target="_blank" rel="noopener">
              Front-end discussion panel
            </a>
          </h3>
          <p>With Luca Mezzalira, Manfred Steyer and Sebastian Gos.</p>
        </div>
        <span class="where">BEC Tech Academy</span>
      </li>
    </ul>
    <p class="rows-more"><NuxtLink to="/talks">All talks</NuxtLink></p>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>Hiring a frontend lead?</h2>
        <p>Open to Lead/Staff Frontend roles, AI-native workflow consulting and speaking — where the interface matters as much as the model behind it.</p>
      </div>
      <div class="callout-actions">
        <a
          class="button"
          href="mailto:kamil.dzieniszewski@gmail.com"
          data-umami-event="contact-click"
          data-umami-event-method="email"
          data-umami-event-placement="callout"
          data-umami-event-page="home"
        >Email me</a>
        <a
          class="button secondary"
          href="https://www.linkedin.com/in/dzieniszewski/"
          data-umami-event="contact-click"
          data-umami-event-method="linkedin"
          data-umami-event-placement="callout"
          data-umami-event-page="home"
          target="_blank"
          rel="noopener"
        >Message on LinkedIn</a>
      </div>
    </div>
  </section>
</template>
