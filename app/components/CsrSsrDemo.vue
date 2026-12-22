<script setup lang="ts">
type SiteKey = 'github.com' | 'excalidraw.com' | 'nextjs.org'
type RenderMode = 'SSR' | 'CSR'

interface SiteExample {
  mode: RenderMode
  lines: Array<Array<{ cls: 't' | 'x' | 'e'; text: string }>>
}

const examples: Record<SiteKey, SiteExample> = {
  'github.com': {
    mode: 'SSR',
    lines: [
      [{ cls: 't', text: '<main>' }],
      [
        { cls: 't', text: '  <h1>' },
        { cls: 'x', text: 'Build and ship software on a single platform' },
        { cls: 't', text: '</h1>' },
      ],
      [
        { cls: 't', text: '  <p>' },
        { cls: 'x', text: "Join the world's most widely adopted developer…" },
        { cls: 't', text: '</p>' },
      ],
      [{ cls: 't', text: '</main>' }],
    ],
  },
  'excalidraw.com': {
    mode: 'CSR',
    lines: [
      [{ cls: 't', text: '<body>' }],
      [
        { cls: 't', text: '  <div id="root">' },
        { cls: 'e', text: '  empty  ' },
        { cls: 't', text: '</div>' },
      ],
      [{ cls: 't', text: '  <script src="/assets/index.js"><' + '/script>' }],
      [{ cls: 't', text: '</body>' }],
    ],
  },
  'nextjs.org': {
    mode: 'SSR',
    lines: [
      [{ cls: 't', text: '<main>' }],
      [
        { cls: 't', text: '  <h1>' },
        { cls: 'x', text: 'The React Framework for the Web' },
        { cls: 't', text: '</h1>' },
      ],
      [
        { cls: 't', text: '  <p>' },
        { cls: 'x', text: "Used by some of the world's largest companies…" },
        { cls: 't', text: '</p>' },
      ],
      [{ cls: 't', text: '</main>' }],
    ],
  },
}

const explanations: Record<RenderMode, string> = {
  SSR: 'Server-rendered: the HTML arrives with the content already in it.',
  CSR: 'Client-rendered: the HTML arrives empty and JavaScript builds the page.',
}

const siteKeys: SiteKey[] = ['github.com', 'excalidraw.com', 'nextjs.org']

const activeSite = ref<SiteKey>('github.com')
const swapKey = ref(0)
const isBumping = ref(false)
let bumpTimer: ReturnType<typeof setTimeout> | undefined

const current = computed(() => examples[activeSite.value])

function selectSite(site: SiteKey) {
  activeSite.value = site
  swapKey.value += 1
  isBumping.value = false
  if (bumpTimer) clearTimeout(bumpTimer)
  requestAnimationFrame(() => {
    isBumping.value = true
    bumpTimer = setTimeout(() => {
      isBumping.value = false
    }, 250)
  })
}

onBeforeUnmount(() => {
  if (bumpTimer) clearTimeout(bumpTimer)
})
</script>

<template>
  <div class="demo">
    <div class="demo-bar">
      <span class="demo-url">{{ activeSite }}</span>
      <span
        class="demo-badge"
        :class="{ bump: isBumping }"
        :data-mode="current.mode"
        aria-live="polite"
      >
        {{ current.mode }}
      </span>
    </div>
    <div class="demo-body">
      <span class="demo-label">First HTML response</span>
      <pre :key="swapKey" class="demo-source" :class="{ swap: swapKey > 0 }"><template v-for="(line, lineIdx) in current.lines" :key="lineIdx"><span v-for="(seg, segIdx) in line" :key="segIdx" :class="seg.cls">{{ seg.text }}</span>{{ lineIdx < current.lines.length - 1 ? '\n' : '' }}</template></pre>
      <p class="demo-explain">{{ explanations[current.mode] }}</p>
    </div>
  </div>
  <div class="demo-sites" role="group" aria-label="Try the detector on an example site">
    Try it on
    <button
      v-for="site in siteKeys"
      :key="site"
      type="button"
      :aria-pressed="activeSite === site ? 'true' : 'false'"
      data-umami-event="csr-demo"
      :data-umami-event-site="site"
      @click="selectSite(site)"
    >
      {{ site }}
    </button>
  </div>
</template>
