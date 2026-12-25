<script setup lang="ts">
import { zappsyRewards, ZAPPSY_EXPIRY, type ZappsyGroup, type ZappsyReward } from '~/data/zappsy'
import { bestBasket } from '~/utils/zappsyBasket.js'

usePageSeo({
  title: 'Na co wydać żappsy? Kalkulator nagród za żappsy',
  description:
    'Nieoficjalny kalkulator żappsów: wpisz, ile masz punktów, a policzy, które ciepłe jedzenie i napoje z Żappki dają najwięcej złotówek za żapps.',
  ogDescription: 'Wpisz liczbę żappsów i zobacz najbardziej opłacalny koszyk nagród.',
  path: '/zappsy',
  locale: 'pl_PL',
  lang: 'pl',
})

const STORAGE_KEY = 'zappsy-calc-v1'
const groups: Array<{ id: 'all' | ZappsyGroup; label: string }> = [
  { id: 'all', label: 'Wszystko' },
  { id: 'cieple', label: '🔥 Ciepłe' },
  { id: 'picie', label: '🥤 Picie' },
]

const balanceInput = ref('')
const group = ref<'all' | ZappsyGroup>('all')
const maxQty = ref(1)
const noEnergy = ref(false)
const prices = ref<Record<string, number>>({})

const balance = computed(() => {
  const n = Number(String(balanceInput.value).replace(/\s/g, ''))
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
})

const rewards = computed<ZappsyReward[]>(() =>
  zappsyRewards
    .filter((r) => group.value === 'all' || r.group === group.value)
    .filter((r) => !noEnergy.value || r.icon !== '⚡')
    .map((r) => (prices.value[r.id] ? { ...r, price: prices.value[r.id] } : r)),
)

const ranking = computed(() =>
  [...rewards.value].sort((a, b) => b.price / b.zappsy - a.price / a.zappsy),
)

const basket = computed(() => bestBasket(rewards.value, balance.value, maxQty.value))

const daysLeft = ref<number | null>(null)

const zl = (n: number) => n.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł'
const pts = (n: number) => n.toLocaleString('pl-PL')
const gr = (r: ZappsyReward) => ((r.price * 100) / r.zappsy).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const edited = (r: ZappsyReward) => prices.value[r.id] !== undefined

function setPrice(r: ZappsyReward, e: Event) {
  const v = Number((e.target as HTMLInputElement).value.replace(',', '.'))
  const original = zappsyRewards.find((x) => x.id === r.id)?.price
  const next = { ...prices.value }
  if (!Number.isFinite(v) || v <= 0 || v === original) delete next[r.id]
  else next[r.id] = Math.round(v * 100) / 100
  prices.value = next
}

function resetPrices() {
  prices.value = {}
}

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (saved.balance) balanceInput.value = String(saved.balance)
    if (saved.group) group.value = saved.group
    if (saved.maxQty) maxQty.value = saved.maxQty
    if (saved.noEnergy) noEnergy.value = true
    if (saved.prices) prices.value = saved.prices
  } catch {}
  daysLeft.value = Math.ceil((new Date(`${ZAPPSY_EXPIRY}T23:59:59+01:00`).getTime() - Date.now()) / 86400000)
  watch(
    [balance, group, maxQty, noEnergy, prices],
    () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ balance: balance.value, group: group.value, maxQty: maxQty.value, noEnergy: noEnergy.value, prices: prices.value }),
      )
    },
    { deep: true },
  )
})
</script>

<template>
  <section class="hero hero-simple zap-hero">
    <p class="eyebrow">Nieoficjalny kalkulator · ciepłe jedzenie i napoje</p>
    <h1>Na co wydać żappsy?</h1>
    <p class="lead">Wpisz, ile masz żappsów. Kalkulator ułoży koszyk nagród, który da najwięcej złotówek, i pokaże, które nagrody są najbardziej opłacalne.</p>
    <p v-if="daysLeft !== null && daysLeft > 0" class="zap-expiry">
      Żappsy ze starego programu są ważne do 4 stycznia 2027. Zostało {{ daysLeft }} {{ daysLeft === 1 ? 'dzień' : 'dni' }}.
    </p>
  </section>

  <section class="section zap-calc">
    <div class="zap-controls">
      <label class="zap-balance">
        <span>Ile masz żappsów?</span>
        <input v-model="balanceInput" type="text" inputmode="numeric" placeholder="np. 10 748" autocomplete="off" aria-describedby="zap-balance-help">
      </label>
      <p id="zap-balance-help" class="zap-help">Stan żappsów widać w Żappce na ekranie głównym.</p>

      <div class="zap-chips" role="group" aria-label="Kategoria">
        <button
          v-for="g in groups"
          :key="g.id"
          type="button"
          class="zap-chip"
          :aria-pressed="group === g.id"
          @click="group = g.id"
        >{{ g.label }}</button>
      </div>

      <div class="zap-options">
        <label>
          Ta sama nagroda
          <select v-model.number="maxQty">
            <option :value="1">maks. 1 raz</option>
            <option :value="2">maks. 2 razy</option>
            <option :value="3">maks. 3 razy</option>
          </select>
        </label>
        <label class="zap-check">
          <input v-model="noEnergy" type="checkbox">
          Bez energetyków
        </label>
      </div>
    </div>

    <div class="zap-basket" aria-live="polite">
      <h2>Najlepszy koszyk</h2>
      <p v-if="!balance" class="zap-muted">Wpisz liczbę żappsów, a koszyk pojawi się tutaj.</p>
      <p v-else-if="!basket.lines.length" class="zap-muted">Za {{ pts(balance) }} żappsów nie ma jeszcze nic w tej kategorii. Najtańsza nagroda kosztuje {{ pts(Math.min(...rewards.map((r) => r.zappsy))) }}.</p>
      <template v-else>
        <ul class="zap-lines">
          <li v-for="line in basket.lines" :key="line.reward.id">
            <span class="zap-icon" aria-hidden="true">{{ line.reward.icon }}</span>
            <span class="zap-name">{{ line.qty > 1 ? `${line.qty}× ` : '' }}{{ line.reward.name }}</span>
            <span class="zap-num">{{ pts(line.reward.zappsy * line.qty) }}</span>
            <span class="zap-num">{{ zl(line.reward.price * line.qty) }}</span>
          </li>
        </ul>
        <div class="zap-total">
          <div><strong>{{ zl(basket.value) }}</strong><span>wartość w sklepie</span></div>
          <div><strong>{{ pts(basket.zappsy) }}</strong><span>żappsów wydasz</span></div>
          <div><strong>{{ pts(balance - basket.zappsy) }}</strong><span>żappsów zostanie</span></div>
        </div>
        <p v-if="maxQty > 1" class="zap-help">Sprawdź w Żappce, czy tę samą nagrodę da się wymienić kilka razy.</p>
      </template>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Ranking opłacalności</h2>
      <p class="section-intro">Ile groszy daje 1 żapps. Cenę możesz poprawić, jeśli w Twojej Żabce jest inna, a ranking i koszyk od razu się przeliczą.</p>
    </div>
    <div class="zap-table-wrap">
      <table class="zap-table">
        <thead>
          <tr>
            <th scope="col">Nagroda</th>
            <th scope="col" class="zap-num">Żappsy</th>
            <th scope="col" class="zap-num">Cena</th>
            <th scope="col" class="zap-num">gr / żapps</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in ranking" :key="r.id" :class="{ 'zap-off': balance > 0 && r.zappsy > balance }">
            <td>
              <span class="zap-icon" aria-hidden="true">{{ r.icon }}</span>
              {{ r.name }}
              <span class="zap-src" :title="r.source === 'sklep' ? 'Cena z gazetki lub menu Żabki' : 'Cena z Wolt (Żabka Jush) minus 6%, szacunek'">{{ edited(r) ? 'Twoja cena' : r.source === 'sklep' ? 'sklep' : 'szacunek' }}</span>
            </td>
            <td class="zap-num">{{ pts(r.zappsy) }}</td>
            <td class="zap-num">
              <input
                class="zap-price"
                type="text"
                inputmode="decimal"
                :value="r.price.toFixed(2).replace('.', ',')"
                :aria-label="`Cena: ${r.name}`"
                @change="setPrice(r, $event)"
              >
            </td>
            <td class="zap-num"><strong>{{ gr(r) }}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="Object.keys(prices).length" class="zap-help">
      Zmieniłeś {{ Object.keys(prices).length }} cen. <button type="button" class="zap-link" @click="resetPrices">Przywróć ceny domyślne</button>
    </p>
  </section>

  <section class="section zap-notes">
    <h2>Skąd są dane</h2>
    <ul>
      <li>Koszty w żappsach spisałem z Żappki 23 grudnia 2026. Nagrody mogą się zmienić, więc przed wymianą sprawdź koszt w aplikacji.</li>
      <li>„sklep”: cena z gazetki albo menu Żabki. „szacunek”: cena z Wolt (Żabka Jush) obniżona o 6%, bo w dostawie produkty są droższe niż w sklepie.</li>
      <li>Ceny w Żabkach różnią się między sklepami. Twoje poprawki cen i liczba żappsów zapisują się tylko w tej przeglądarce.</li>
      <li>To nieoficjalne narzędzie, niezwiązane z Żabką Polska. Kalkulator nie łączy się z Żappką i nie zbiera żadnych danych.</li>
    </ul>
  </section>
</template>

<style scoped>
.zap-hero { padding-bottom: 2.5rem; }
.zap-expiry {
  display: inline-block;
  margin: 1.5rem 0 0;
  padding: 0.5rem 0.875rem;
  border-radius: var(--radius);
  background: var(--green-soft);
  color: var(--green);
  font-weight: 600;
}
.zap-calc {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 2rem;
  align-items: start;
}
.zap-controls { display: grid; gap: 1rem; }
.zap-balance { display: grid; gap: 0.5rem; font-weight: 600; }
.zap-balance input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 2rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.zap-balance input:focus-visible,
.zap-price:focus-visible,
select:focus-visible { outline: 2px solid var(--green); outline-offset: 1px; }
.zap-help, .zap-muted { margin: 0; color: var(--muted); font-size: 0.9375rem; }
.zap-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.zap-chip {
  min-height: 2.75rem;
  padding: 0 1.125rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.zap-chip[aria-pressed="true"] { border-color: var(--green); background: var(--green); color: var(--paper); }
.zap-options { display: flex; flex-wrap: wrap; gap: 1rem 1.5rem; align-items: center; }
.zap-options label { display: flex; gap: 0.5rem; align-items: center; }
.zap-options select {
  min-height: 2.5rem;
  padding: 0 0.5rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
}
.zap-check input { width: 1.125rem; height: 1.125rem; accent-color: var(--green); }
.zap-basket { padding: 1.5rem; border-radius: var(--radius-lg); background: var(--soft); }
.zap-basket h2 { margin: 0 0 1rem; font-size: 1.5rem; }
.zap-lines { display: grid; gap: 0.5rem; margin: 0; padding: 0; list-style: none; }
.zap-lines li {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 0.75rem;
  align-items: center;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius);
  background: var(--paper);
}
.zap-icon { font-size: 1.25rem; }
.zap-name { font-weight: 600; }
.zap-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.zap-total { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin: 1rem 0 0.75rem; }
.zap-total div { display: grid; gap: 0.125rem; }
.zap-total strong { font-size: 1.375rem; font-variant-numeric: tabular-nums; }
.zap-total div:first-child strong { color: var(--green); }
.zap-total span { color: var(--muted); font-size: 0.875rem; }
.zap-table-wrap { overflow-x: auto; }
.zap-table { width: 100%; border-collapse: collapse; }
.zap-table th, .zap-table td { padding: 0.625rem 0.5rem; border-bottom: 1px solid var(--line); text-align: left; }
.zap-table th { color: var(--muted); font-size: 0.875rem; font-weight: 600; }
.zap-table th.zap-num, .zap-table td.zap-num { text-align: right; }
.zap-off { opacity: 0.45; }
.zap-src {
  margin-left: 0.375rem;
  padding: 0.0625rem 0.375rem;
  border-radius: 4px;
  background: var(--soft);
  color: var(--muted);
  font-size: 0.75rem;
  white-space: nowrap;
}
.zap-price {
  width: 5.25rem;
  padding: 0.25rem 0.375rem;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.zap-link { padding: 0; border: 0; background: none; color: var(--green); font: inherit; text-decoration: underline; cursor: pointer; }
.zap-notes ul { display: grid; gap: 0.5rem; max-width: 48rem; margin: 1rem 0 0; padding-left: 1.25rem; color: var(--muted); }
@media (max-width: 920px) {
  .zap-calc { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
  .zap-lines li { grid-template-columns: auto 1fr auto; }
  .zap-lines li > :nth-child(3) { display: none; }
  .zap-src { display: none; }
}
</style>
