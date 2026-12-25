<script setup lang="ts">
const route = useRoute()

const skipLabel = computed(() =>
  ['/zabkomapka', '/zappsy'].includes(route.path) ? 'Przejdź do treści' : 'Skip to content',
)
</script>

<template>
  <a class="skip-link" href="#main">{{ skipLabel }}</a>
  <div class="page">
    <SiteHeader />
    <main id="main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
