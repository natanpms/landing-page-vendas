import { test } from 'node:test'
import assert from 'node:assert/strict'
import { planPricing, brl } from './price.js'

const MENSAL = 23900

test('plano anual: total, pix, parcela e economia', () => {
  const p = planPricing({ months: 12, monthly: 14900 }, MENSAL)
  assert.equal(p.total, 178800)
  assert.equal(p.pix, 169860) // 5% off, arredondado em centavos
  assert.equal(p.installments, 12)
  assert.equal(p.installment, 14900)
  assert.equal(p.savings, 108000)
})

test('plano mensal não tem economia nem parcelamento', () => {
  const p = planPricing({ months: 1, monthly: MENSAL }, MENSAL)
  assert.equal(p.savings, 0)
  assert.equal(p.installments, 1)
  assert.equal(p.installment, MENSAL)
})

test('brl formata em centavos', () => {
  assert.match(brl(14900), /149,00/)
})
