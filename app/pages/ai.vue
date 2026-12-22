<script setup lang="ts">
usePageSeo({
  title: 'AI - Kamil Dzieniszewski',
  description: 'AI-native development profile of Kamil Dzieniszewski: AI Devs, RAG, agents, LLM APIs and AI developer tools.',
  ogDescription: 'AI-native development: AI Devs, RAG, agents, LLM APIs and AI developer tools.',
  path: '/ai',
})
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">AI-native developer</p>
      <h1>AI is part of how I build software.</h1>
      <p class="lead">LLM APIs, RAG, agents, structured outputs and AI-assisted development. Practical work, not just curiosity.</p>
    </div>
    <div class="hero-media">
      <img
        src="/photos/devin-ambassador.webp"
        srcset="/photos/devin-ambassador-960.webp 960w, /photos/devin-ambassador.webp 1600w"
        sizes="(max-width: 920px) 100vw, 480px"
        alt="Kamil hosting a Devin (formerly Windsurf) community meetup"
        width="1600"
        height="1200"
        fetchpriority="high"
      >
    </div>
  </section>

  <section class="section">
    <div class="grid">
      <article class="card">
        <span class="badge active">completed</span>
        <h3>AI Devs 2 and 3</h3>
        <p>Hands-on AI development programs covering LLM APIs, retrieval, tools and real application patterns.</p>
        <div class="tags">
          <span class="tag">aidevs.pl</span>
          <span class="tag">LLM APIs</span>
        </div>
      </article>

      <article class="card">
        <span class="badge soon">in progress</span>
        <h3>AI Devs 4</h3>
        <p>Going deeper into agents, evaluation and production-minded AI workflows.</p>
        <div class="tags">
          <span class="tag">Agents</span>
          <span class="tag">Evaluation</span>
        </div>
      </article>

      <article class="card">
        <span class="badge active">daily</span>
        <h3>Devin (formerly Windsurf)</h3>
        <p>AI coding tools I use in everyday engineering. I am also a Devin Ambassador in Warsaw.</p>
        <div class="tags">
          <span class="tag">AI IDE</span>
          <span class="tag">Community</span>
        </div>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>What I build with AI</h2>
        <p>Product features backed by OpenAI, Anthropic and Gemini; RAG pipelines; agent workflows; internal tools; and faster frontend iteration loops.</p>
      </div>
      <a
        class="button"
        href="https://windsurf.com/refer?referral_code=b506a23128"
        data-umami-event="referral-click"
        data-umami-event-page="ai"
        target="_blank"
        rel="sponsored noopener"
      >Try Devin (referral link)</a>
    </div>
  </section>
</template>
