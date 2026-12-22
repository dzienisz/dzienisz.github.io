<script setup lang="ts">
const route = useRoute()

const pageSlug = computed(() => {
  if (route.path === '/') return 'home'
  return route.path.replace(/^\//, '') || 'home'
})

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/ai', label: 'AI' },
  { to: '/stack', label: 'Stack' },
  { to: '/talks', label: 'Talks' },
]

function isCurrent(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to
}
</script>

<template>
  <header class="topbar">
    <NuxtLink class="brand" to="/">
      Kamil Dzieniszewski <span>Warsaw, Poland</span>
    </NuxtLink>
    <nav class="nav" aria-label="Main navigation">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :aria-current="isCurrent(item.to) ? 'page' : undefined"
      >
        {{ item.label }}
      </NuxtLink>
      <a
        href="/cv.pdf"
        data-umami-event="cv-click"
        :data-umami-event-page="pageSlug"
      >
        CV
      </a>
    </nav>
  </header>
</template>
