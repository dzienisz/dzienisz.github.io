function gcd(a, b) {
  while (b) [a, b] = [b, a % b]
  return a
}

// Picks rewards that fit in `budget` żappsy and give the most złoty.
// Ties go to the basket that spends more żappsy.
export function bestBasket(rewards, budget, maxQty = 1) {
  const items = rewards.filter((r) => r.zappsy > 0 && r.zappsy <= budget && r.price > 0)
  if (!items.length) return { lines: [], zappsy: 0, value: 0 }

  const unit = items.reduce((g, r) => gcd(g, r.zappsy), 0)
  const cap = Math.floor(budget / unit)
  const copies = []
  for (const r of items) {
    const qty = Math.min(maxQty, Math.floor(budget / r.zappsy))
    for (let i = 0; i < qty; i++) copies.push(r)
  }

  const best = new Float64Array(cap + 1)
  const take = copies.map(() => new Uint8Array(cap + 1))
  copies.forEach((r, i) => {
    const w = r.zappsy / unit
    const v = Math.round(r.price * 100) * (cap + 1) + w
    for (let c = cap; c >= w; c--) {
      if (best[c - w] + v > best[c]) {
        best[c] = best[c - w] + v
        take[i][c] = 1
      }
    }
  })

  const counts = new Map()
  let rest = cap
  let used = 0
  let cents = 0
  for (let i = copies.length - 1; i >= 0; i--) {
    if (!take[i][rest]) continue
    const r = copies[i]
    counts.set(r, (counts.get(r) || 0) + 1)
    rest -= r.zappsy / unit
    used += r.zappsy
    cents += Math.round(r.price * 100)
  }
  const lines = [...counts].map(([reward, qty]) => ({ reward, qty }))
  lines.sort((a, b) => b.reward.price / b.reward.zappsy - a.reward.price / a.reward.zappsy)
  return { lines, zappsy: used, value: cents / 100 }
}
