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
        <span class="badge active">completed</span>
        <h3>AI Devs 4</h3>
        <p>Agents, evaluation and production-minded AI workflows — completing all three editions (2, 3 and 4).</p>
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
    <div class="section-head">
      <h2>Shipped with AI</h2>
      <p class="section-intro">Concrete results from team workflows and public products.</p>
    </div>
    <ul class="rows">
      <li>
        <span class="when">Teams</span>
        <div>
          <h3>2× feature delivery speed at Playsmart.io</h3>
          <p>Introduced Cursor, Claude (Sonnet &amp; Opus) and CodeRabbit into daily frontend delivery across two Nordic platforms.</p>
        </div>
        <span class="where">Workflow</span>
      </li>
      <li>
        <span class="when">Product</span>
        <div>
          <h3><NuxtLink to="/zureq-shopper">ZUREQ Shopper</NuxtLink></h3>
          <p>Natural-language search across 13,000+ independent online shops on iPhone, Chrome and Firefox.</p>
        </div>
        <span class="where">AI commerce</span>
      </li>
      <li>
        <span class="when">Extension</span>
        <div>
          <h3>
            <a
              href="https://chromewebstore.google.com/detail/comment-vibe/kibcnjcipaofjlbbnjdjaobbkoajiejp?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=ai"
              data-umami-event="cws-click"
              data-umami-event-extension="comment-vibe"
              data-umami-event-page="ai"
              target="_blank"
              rel="noopener"
            >Comment Vibe</a>
          </h3>
          <p>Chrome extension that reads sentiment and tone across comment sections using an LLM.</p>
        </div>
        <span class="where">★ 5.0</span>
      </li>
    </ul>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>Bringing AI workflows to your team?</h2>
        <p>Product features backed by OpenAI, Anthropic and Gemini; RAG pipelines; agent workflows; and pragmatic AI-assisted engineering habits.</p>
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
