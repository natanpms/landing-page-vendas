import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { included, plans } from '../data/content'
import { brl, planPricing } from '../lib/price'
import { fadeUp, scaleIn, stagger } from '../lib/motion'
import Button from './ui/Button'
import Check from './ui/Check'
import SectionHeading from './ui/SectionHeading'
import { RevealGroup, RevealItem } from './ui/Reveal'

const METHODS = [
  { id: 'pix', label: 'PIX (5% off)' },
  { id: 'cartao', label: 'Cartão 12x' },
]

const baseMonthly = plans.find((p) => p.months === 1).monthly

export default function Pricing() {
  const [method, setMethod] = useState('pix')

  return (
    <section id="planos" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Planos"
        title={
          <>
            Escolha o seu <span className="text-blood italic">compromisso</span>
          </>
        }
        subtitle="Quanto maior o período, menor a mensalidade. Sem taxa de adesão e com 7 dias de garantia."
      />

      <div className="mt-10 flex justify-center">
        <div
          role="radiogroup"
          aria-label="Forma de pagamento"
          className="flex rounded-full border border-ink-line bg-ink-soft p-1"
        >
          {METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={method === m.id}
              onClick={() => setMethod(m.id)}
              className="relative rounded-full px-5 py-2 text-sm font-semibold"
            >
              {method === m.id && (
                <motion.span
                  layoutId="method-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-blood"
                />
              )}
              <span className={`relative ${method === m.id ? 'text-white' : 'text-bone/60'}`}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <RevealGroup
        variants={stagger(0.1)}
        className="snap-row mt-12 -mx-5 gap-4 px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} method={method} />
        ))}
      </RevealGroup>

      <RevealGroup
        variants={stagger(0.06)}
        className="mt-16 rounded-3xl border border-ink-line bg-ink-soft/50 p-8 sm:p-10"
      >
        <RevealItem as="h3" variants={fadeUp} className="text-2xl">
          Incluso em <span className="text-blood">todos</span> os planos
        </RevealItem>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {included.map((item) => (
            <RevealItem
              as="li"
              key={item}
              variants={fadeUp}
              className="flex items-start gap-3 text-sm text-bone/70"
            >
              <Check className="mt-0.5" />
              {item}
            </RevealItem>
          ))}
        </ul>
      </RevealGroup>
    </section>
  )
}

function PlanCard({ plan, method }) {
  const price = planPricing(plan, baseMonthly)
  const isPix = method === 'pix'

  return (
    <RevealItem
      variants={scaleIn}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative flex min-w-[78%] shrink-0 snap-center flex-col rounded-3xl border p-7 sm:min-w-0 sm:shrink ${
        plan.featured
          ? 'border-blood bg-gradient-to-b from-blood/15 to-ink-soft'
          : 'border-ink-line bg-ink-soft/50'
      }`}
    >
      {plan.tag && (
        <motion.span
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-3 left-7 rounded-full bg-blood px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white"
        >
          {plan.tag}
        </motion.span>
      )}

      <h3 className="text-xl">{plan.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-bone/40">
        {plan.months} {plan.months === 1 ? 'mês' : 'meses'}
      </p>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-5xl">{brl(price.monthly).replace(',00', '')}</span>
        <span className="text-sm text-bone/50">/mês</span>
      </div>

      {/* o valor troca junto com a forma de pagamento */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={method}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-3 text-sm text-bone/60"
        >
          {isPix ? (
            <>
              <span className="text-bone">{brl(price.pix)}</span> à vista no PIX
            </>
          ) : (
            <>
              <span className="text-bone">
                {price.installments}x {brl(price.installment)}
              </span>{' '}
              sem juros
            </>
          )}
        </motion.p>
      </AnimatePresence>

      <p className="mt-1 text-xs text-bone/35">Total {brl(price.total)}</p>

      {price.savings > 0 && (
        <p className="mt-4 inline-flex w-fit rounded-full bg-blood/10 px-3 py-1 text-xs font-semibold text-blood">
          Economize {brl(price.savings)}
        </p>
      )}

      <Button
        href="#checkout"
        variant={plan.featured ? 'primary' : 'ghost'}
        className="mt-8 w-full"
      >
        Assinar
      </Button>
    </RevealItem>
  )
}
