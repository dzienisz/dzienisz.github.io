<script setup lang="ts">
usePageSeo({
  title: 'Privacy Policy — TubePulse',
  description: 'Privacy policy for the TubePulse Chrome extension.',
  path: '/tubepulse-privacy',
  favicon: { href: '/icons/tubepulse.svg', type: 'image/svg+xml' },
})
</script>

<template>
  <section class="hero hero-simple">
    <p class="eyebrow">Privacy Policy · Updated December 2026</p>
    <h1>TubePulse Privacy Policy</h1>
    <p class="lead">TubePulse is built as a local-first Chrome extension. Your personal watch history never leaves your browser.</p>
  </section>

  <section class="section">
    <div class="grid">
      <div class="card">
        <h3>1. Local-first data storage</h3>
        <p>All personal viewing analytics—watched video titles, video IDs, channel names, watch duration, playback speeds, daily goals and settings—are stored strictly locally on your device using Chrome's <code>chrome.storage.local</code> API. TubePulse operates no backend tracking server and requires no account.</p>
      </div>
      <div class="card">
        <h3>2. Optional dislike estimates</h3>
        <p>When "Fetch dislike estimates (Return YouTube Dislike)" is enabled in TubePulse Settings, the background service worker sends an HTTPS GET request containing only the active YouTube <code>videoId</code> to <code>returnyoutubedislikeapi.com</code>. No cookies or user identifiers are sent, and you can turn this off anytime.</p>
      </div>
      <div class="card">
        <h3>3. Permissions used</h3>
        <p><code>storage</code> saves your stats locally. <code>sidePanel</code> powers the live companion panel. Content scripts on <code>www.youtube.com</code> and <code>music.youtube.com</code> read playback state and public video/track metadata. Host permission for <code>returnyoutubedislikeapi.com</code> fetches optional dislike estimates.</p>
      </div>
      <div class="card">
        <h3>4. Optional uninstall survey</h3>
        <p>When TubePulse is uninstalled, Chrome opens an optional Google Form. Answers are anonymous and governed by <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's Privacy Policy</a>. No video IDs or watch history are included in the link.</p>
      </div>
      <div class="card">
        <h3>5. Data control &amp; deletion</h3>
        <p>Inside TubePulse Dashboard &rarr; Settings you can export your full history as JSON, restore a backup, or erase all locally stored statistics with one click. Uninstalling TubePulse deletes all local extension storage.</p>
      </div>
    </div>
    <p class="rows-more">
      <NuxtLink to="/tubepulse">&larr; Back to TubePulse</NuxtLink>
    </p>
  </section>
</template>
