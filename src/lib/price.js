/** Dinheiro em centavos (inteiro) — evita 0.1+0.2 em qualquer conta de desconto. */

export const PIX_DISCOUNT = 0.05
export const MAX_INSTALLMENTS = 12

const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const brl = (cents) => formatter.format(cents / 100)

/**
 * @param {{ months: number, monthly: number }} plan preço mensal do plano, em centavos
 * @param {number} baseMonthly preço do plano mensal (referência de economia), em centavos
 */
export function planPricing({ months, monthly }, baseMonthly) {
  const total = months * monthly
  const installments = months === 1 ? 1 : MAX_INSTALLMENTS

  return {
    total,
    monthly,
    pix: Math.round(total * (1 - PIX_DISCOUNT)),
    installments,
    installment: Math.round(total / installments),
    savings: Math.max(0, (baseMonthly - monthly) * months),
  }
}
