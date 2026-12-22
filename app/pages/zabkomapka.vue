<script setup lang="ts">
usePageSeo({
  title: 'Żabkomapka - mapa odwiedzonych Żabek',
  description:
    'Żabkomapka: darmowa apka do odhaczania odwiedzonych Żabek. Ponad 13\u00a0600 sklepów na mapie, zakupy, Żabki bez alko, spacery z GPS, wyzwania, dzielnice Warszawy i wspólna mapa z przyjaciółmi.',
  ogDescription: 'Odhaczaj odwiedzone Żabki, zakupy i spacery na jednej mapie.',
  path: '/zabkomapka',
  ogImage: 'https://dzienko.dev/photos/zabkomapka/og.png',
  ogImageWidth: 1024,
  ogImageHeight: 500,
  ogImageAlt: 'Żabkomapka - odhaczaj odwiedzone Żabki',
  locale: 'pl_PL',
  lang: 'pl',
  favicon: { href: '/icons/zabkomapka.svg', type: 'image/svg+xml' },
})
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Darmowa apka · web i Android</p>
      <h1 class="app-title">
        <img src="/icons/zabkomapka.svg" alt="" width="56" height="56">
        Żabkomapka
      </h1>
      <p class="lead">Odhaczaj Żabki, w których byłaś. Wszystkie ponad 13&nbsp;600 sklepów w Polsce są na jednej mapie. Przy każdej wizycie zapiszesz datę i zakupy.</p>
      <div class="actions">
        <a
          class="button"
          href="https://zabkomapka.vercel.app/?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=zabkomapka"
          data-umami-event="zabkomapka-open"
          data-umami-event-place="hero"
          target="_blank"
          rel="noopener"
        >Otwórz Żabkomapkę</a>
        <a
          class="button secondary"
          href="/downloads/zabkomapka-0.5.4.apk"
          download
          data-umami-event="zabkomapka-apk"
          data-umami-event-place="hero"
        >Pobierz APK na Androida</a>
      </div>
      <p class="fine">Działa w przeglądarce na telefonie i komputerze, bez konta i bez logowania. APK na Androida to wersja 0.5.4 (4 MB). Przy instalacji telefon poprosi o zgodę na instalowanie aplikacji z tego źródła. Wkrótce też w Google Play.</p>
    </div>
    <div class="hero-media phone">
      <img src="/photos/zabkomapka/mapa.jpg" alt="Mapa Żabek w Warszawie w Żabkomapce" width="540" height="960" fetchpriority="high">
    </div>
  </section>

  <section id="funkcje" class="section">
    <div class="section-head">
      <h2>Co potrafi</h2>
      <p class="section-intro">Prosty dziennik Żabek dla tych, które chcą zaliczyć wszystkie.</p>
    </div>
    <div class="grid">
      <div class="card">
        <h3>🐸 Mapa wszystkich Żabek</h3>
        <p>Ponad 13&nbsp;600 sklepów z adresami i godzinami otwarcia, lista aktualizowana codziennie z zabka.pl. Kolor pinezki pokazuje, które już odwiedziłaś, a które czekają.</p>
      </div>
      <div class="card">
        <h3>✅ Odhaczanie wizyt</h3>
        <p>Jedno kliknięcie „Byłam tu teraz”. Możesz dopisać zakupy, notatkę albo starszą wizytę z inną datą i oznaczyć Żabkę bez alko.</p>
      </div>
      <div class="card">
        <h3>🚶 Spacery z GPS</h3>
        <p>Zapisuje trasę i dystans, także przy zgaszonym ekranie na Androidzie. Żabki odhaczone po drodze liczą się do spaceru. Powiadomienia o Żabkach w pobliżu i automatyczne odhaczanie włączysz w ustawieniach.</p>
      </div>
      <div class="card">
        <h3>🏙️ Dzielnice Warszawy</h3>
        <p>Każda z 18 dzielnic zielenieje razem z postępem. Cała zaliczona dzielnica daje odznakę, np. „Wola zaliczona”.</p>
      </div>
      <div class="card">
        <h3>🏆 Wyzwania i statystyki</h3>
        <p>Na przykład 10 Żabek w jeden dzień albo Żabki w 5 miastach. Do tego wizyty dzień po dniu, ulubione sklepy i podsumowanie roku.</p>
      </div>
      <div class="card">
        <h3>👯 Wspólna mapa</h3>
        <p>Wyślij link przyjaciółce i odhaczajcie razem. Przy każdej wizycie widać, kto ją zapisał. Nie trzeba zakładać konta.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Jak to wygląda</h2>
    </div>
    <div class="phones">
      <figure>
        <img src="/photos/zabkomapka/mapa.jpg" alt="Mapa Żabek" width="540" height="960" loading="lazy" decoding="async">
        <figcaption>Mapa</figcaption>
      </figure>
      <figure>
        <img src="/photos/zabkomapka/zabka.jpg" alt="Karta sklepu z przyciskiem Byłam tu teraz" width="540" height="960" loading="lazy" decoding="async">
        <figcaption>Karta Żabki</figcaption>
      </figure>
      <figure>
        <img src="/photos/zabkomapka/statystyki.jpg" alt="Statystyki wizyt" width="540" height="960" loading="lazy" decoding="async">
        <figcaption>Statystyki</figcaption>
      </figure>
      <figure>
        <img src="/photos/zabkomapka/wspolna-mapa.jpg" alt="Wspólna mapa z przyjaciółką" width="540" height="960" loading="lazy" decoding="async">
        <figcaption>Wspólna mapa</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="callout">
      <div>
        <h2>Zacznij odhaczać</h2>
        <p>Bez konta i bez reklam. Wizyty i trasy zostają na Twoim telefonie. Na serwer trafiają tylko wizyty ze wspólnej mapy i Twoja lokalizacja, jeśli sama ją udostępnisz. Apka jest nieoficjalna i nie jest związana z Żabka Polska.</p>
      </div>
      <div class="actions">
        <a
          class="button"
          href="https://zabkomapka.vercel.app/?utm_source=dzienko.dev&utm_medium=referral&utm_campaign=zabkomapka"
          data-umami-event="zabkomapka-open"
          data-umami-event-place="footer"
          target="_blank"
          rel="noopener"
        >Otwórz Żabkomapkę</a>
        <a
          class="button secondary"
          href="/downloads/zabkomapka-0.5.4.apk"
          download
          data-umami-event="zabkomapka-apk"
          data-umami-event-place="footer"
        >Pobierz APK na Androida</a>
      </div>
    </div>
    <p class="fine">
      <a href="https://zabkomapka.vercel.app/privacy.html" target="_blank" rel="noopener">Polityka prywatności</a>
    </p>
  </section>
</template>

<style scoped>
.app-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.app-title img {
  width: 3.5rem;
  height: 3.5rem;
}

.phones {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.phones figure {
  margin: 0;
}

.phones img {
  width: 100%;
  height: auto;
  aspect-ratio: 9 / 16;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
}

.phones figcaption {
  margin-top: 0.6rem;
  color: var(--muted);
  font-size: 0.875rem;
  text-align: center;
}

.hero-media.phone {
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: var(--green-soft);
}

.hero-media.phone img {
  width: min(100%, 280px);
  height: auto;
  object-fit: contain;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
}

.fine {
  color: var(--muted);
  font-size: 0.875rem;
}

@media (max-width: 920px) {
  .phones {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-media.phone img {
    aspect-ratio: auto;
  }
}
</style>
