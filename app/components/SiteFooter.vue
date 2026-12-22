<script setup lang="ts">
const route = useRoute()

const pageSlug = computed(() => {
  if (route.path === '/') return 'home'
  return route.path.replace(/^\//, '') || 'home'
})

const isHome = computed(() => route.path === '/')
const isDonut = computed(() => route.path === '/donut')
</script>

<template>
  <footer class="footer">
    <span>dzienko.dev</span>
    <span v-if="isHome">
      <NuxtLink to="/gallery">Gallery</NuxtLink> ·
      <a href="/terminal.html" title="The old terminal version of this site">&gt;_</a> ·
      <NuxtLink to="/donut" title="ASCII donut">🍩</NuxtLink> ·
      <a
        href="https://github.com/dzienisz"
        data-umami-event="social-click"
        data-umami-event-network="github"
        data-umami-event-page="home"
        target="_blank"
        rel="noopener"
      >GitHub</a> ·
      <a
        href="https://www.linkedin.com/in/dzieniszewski/"
        data-umami-event="social-click"
        data-umami-event-network="linkedin"
        data-umami-event-page="home"
        target="_blank"
        rel="noopener"
      >LinkedIn</a>
    </span>
    <span v-else-if="isDonut">
      <NuxtLink to="/gallery">Gallery</NuxtLink> ·
      <a href="/terminal.html">&gt;_ terminal</a> ·
      <a
        href="https://github.com/dzienisz"
        data-umami-event="social-click"
        data-umami-event-network="github"
        data-umami-event-page="donut"
        target="_blank"
        rel="noopener"
      >GitHub</a>
    </span>
    <span v-else>
      <NuxtLink to="/gallery">Gallery</NuxtLink> ·
      <a
        href="https://github.com/dzienisz"
        data-umami-event="social-click"
        data-umami-event-network="github"
        :data-umami-event-page="pageSlug"
        target="_blank"
        rel="noopener"
      >GitHub</a> ·
      <a
        href="https://www.linkedin.com/in/dzieniszewski/"
        data-umami-event="social-click"
        data-umami-event-network="linkedin"
        :data-umami-event-page="pageSlug"
        target="_blank"
        rel="noopener"
      >LinkedIn</a>
    </span>
  </footer>
</template>
