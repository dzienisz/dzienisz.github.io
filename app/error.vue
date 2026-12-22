<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

useHead({
  title: 'Not Found - Kamil Dzieniszewski',
  meta: [
    { name: 'description', content: 'This page does not exist on dzienko.dev.' },
    { name: 'robots', content: 'noindex' },
  ],
})

const is404 = computed(() => props.error?.statusCode === 404)
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <SiteHeader />

    <main id="main">
      <section class="hero hero-simple">
        <p class="eyebrow">{{ error?.statusCode || 404 }}</p>
        <h1 v-if="is404">cd: no such file or directory.</h1>
        <h1 v-else>Something went wrong.</h1>
        <p class="lead">
          <template v-if="is404">
            This page does not exist. It may have been part of the old terminal site.
          </template>
          <template v-else>
            {{ error?.statusMessage || 'An unexpected error occurred.' }}
          </template>
        </p>
        <div class="actions">
          <NuxtLink class="button" to="/">Back home</NuxtLink>
          <a class="button secondary" href="/terminal.html">Open the terminal</a>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
