<script setup lang="ts">
usePageSeo({
  title: 'ASCII Donut - Kamil Dzieniszewski',
  description: 'A tiny ASCII donut easter egg from the old dzienko.dev terminal.',
  path: '/donut',
  robots: 'noindex, follow',
})

const canvasRef = ref<HTMLPreElement | null>(null)
const paused = ref(false)

let rafId: number | undefined
let A = 0
let B = 0

const W = 70
const H = 40
const CHARS = '.,-~:;=!*#$@'

function renderFrame() {
  const buf = new Array<string>(W * H).fill(' ')
  const zbuf = new Array<number>(W * H).fill(0)

  const cosA = Math.cos(A)
  const sinA = Math.sin(A)
  const cosB = Math.cos(B)
  const sinB = Math.sin(B)

  for (let theta = 0; theta < 2 * Math.PI; theta += 0.07) {
    const cosTheta = Math.cos(theta)
    const sinTheta = Math.sin(theta)

    for (let phi = 0; phi < 2 * Math.PI; phi += 0.02) {
      const cosPhi = Math.cos(phi)
      const sinPhi = Math.sin(phi)
      const cx = cosTheta + 2
      const cy = sinTheta
      const x = cx * (cosB * cosPhi + sinA * sinB * sinPhi) - cy * cosA * sinB
      const y = cx * (sinB * cosPhi - sinA * cosB * sinPhi) + cy * cosA * cosB
      const z = 5 + cosA * cx * sinPhi + cy * sinA
      const ooz = 1 / z
      const px = Math.floor(W / 2 + 28 * ooz * x)
      const py = Math.floor(H / 2 - 12 * ooz * y)

      if (px >= 0 && px < W && py >= 0 && py < H) {
        const idx = py * W + px
        const L =
          cosPhi * cosTheta * sinB -
          cosA * cosTheta * sinPhi -
          sinA * sinTheta +
          cosB * (cosA * sinTheta - cosTheta * sinA * sinPhi)

        if (ooz > (zbuf[idx] ?? 0)) {
          zbuf[idx] = ooz
          const charIdx = Math.max(0, Math.floor(L * 8))
          buf[idx] = CHARS[charIdx] ?? CHARS[0]!
        }
      }
    }
  }

  let out = ''
  for (let row = 0; row < H; row++) {
    out += buf.slice(row * W, row * W + W).join('') + '\n'
  }
  if (canvasRef.value) {
    canvasRef.value.textContent = out
  }

  A += 0.04
  B += 0.02
}

function loop() {
  if (!paused.value) renderFrame()
  rafId = requestAnimationFrame(loop)
}

function onKeydown(event: KeyboardEvent) {
  if (event.code === 'Space') {
    event.preventDefault()
    paused.value = !paused.value
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  loop()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (rafId !== undefined) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section class="hero hero-simple">
    <p class="eyebrow">Archive toy</p>
    <h1>A small ASCII artifact from the old terminal era.</h1>
    <p class="lead">The site is cleaner now, but the rotating donut can stay as a tiny technical souvenir.</p>
  </section>

  <section class="section">
    <div class="donut-wrap" aria-label="Animated ASCII donut">
      <pre ref="canvasRef" />
    </div>
    <p class="hint">
      {{ paused ? 'Paused — press space to resume.' : 'Press space to pause.' }}
    </p>
  </section>
</template>

<style scoped>
.donut-wrap {
  display: grid;
  place-items: center;
  min-height: 520px;
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: var(--shadow);
  overflow: auto;
}

pre {
  margin: 0;
  color: var(--green);
  font: 13px / 1.15 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace;
  letter-spacing: 1px;
  user-select: none;
}

.hint {
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 14px;
  text-align: center;
}

@media (max-width: 620px) {
  .donut-wrap {
    min-height: 420px;
    padding: 18px 10px;
    overflow: hidden;
  }

  pre {
    font-size: 5px;
    letter-spacing: 0.35px;
  }
}
</style>
