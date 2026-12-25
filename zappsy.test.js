import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bestBasket } from './app/utils/zappsyBasket.js'

const r = (name, zappsy, price) => ({ name, zappsy, price })

test('picks the most valuable combination within the budget', () => {
  const items = [r('a', 1000, 5), r('b', 600, 4), r('c', 500, 3.5)]
  const out = bestBasket(items, 1100, 1)
  assert.equal(out.value, 7.5)
  assert.equal(out.zappsy, 1100)
  assert.deepEqual(out.lines.map((l) => l.reward.name).sort(), ['b', 'c'])
})

test('respects the per-reward limit', () => {
  const items = [r('a', 500, 3), r('b', 400, 1)]
  assert.equal(bestBasket(items, 1000, 1).value, 4)
  const two = bestBasket(items, 1000, 2)
  assert.equal(two.value, 6)
  assert.deepEqual(two.lines.map((l) => [l.reward.name, l.qty]), [['a', 2]])
})

test('on equal value spends more żappsy', () => {
  const items = [r('small', 300, 2), r('big', 500, 2)]
  const out = bestBasket(items, 500, 1)
  assert.equal(out.lines[0].reward.name, 'big')
})

test('empty when nothing fits', () => {
  assert.deepEqual(bestBasket([r('a', 900, 5)], 800), { lines: [], zappsy: 0, value: 0 })
  assert.deepEqual(bestBasket([r('a', 900, 5)], 0), { lines: [], zappsy: 0, value: 0 })
})
