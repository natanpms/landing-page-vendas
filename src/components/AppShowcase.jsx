import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { appFeatures, brand } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import Button from './ui/Button'
import { RevealGroup, RevealItem } from './ui/Reveal'

const SCREENS = [
  { title: 'Treino de hoje', rows: ['Supino reto  4x8', 'Crucifixo  3x12', 'Tríceps corda  3x15'] },
  { title: 'Macros do dia', rows: ['Proteína  178 / 180 g', 'Carbo  242 / 250 g', 'Gordura  58 / 60 g'] },
  { title: 'Evolução', rows: ['Peso  -0,6 kg na semana', 'Cintura  -1,5 cm', 'Aderência  94%'] },
]

export default function AppShowcase() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SCREENS.length), 3200)
    return () => clearInterval(id)
  }, [])

  const screen = SCREENS[index]

  return (
    <section id="app" className="relative overflow-hidden border-y border-ink-line bg-ink-soft/40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-24 lg:grid-cols-2 sm:py-32">
        <RevealGroup variants={stagger(0.1)}>
          <RevealItem
            as="span"
            variants={fadeUp}
            className="inline-flex rounded-full border border-blood/40 bg-blood/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blood"
          >
            App incluso
          </RevealItem>
          <RevealItem as="h2" variants={fadeUp} className="mt-5 text-4xl sm:text-5xl">
            Seu plano no <span className="text-blood italic">bolso</span>
          </RevealItem>
          <RevealItem as="p" variants={fadeUp} className="mt-4 max-w-md text-bone/60">
            O app {brand.name} vem com o plano, sem anúncio e sem custo extra. Treino, dieta e
            evolução no mesmo lugar.
          </RevealItem>
          <ul className="mt-8 space-y-3">
            {appFeatures.map((f) => (
              <RevealItem
                as="li"
                key={f}
                variants={fadeUp}
                className="flex items-start gap-3 text-sm text-bone/70"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blood/15 text-[10px] text-blood">
                  ✓
                </span>
                {f}
              </RevealItem>
            ))}
          </ul>
          <RevealItem variants={fadeUp} className="mt-8">
            <Button href="#planos" size="lg">
              Quero o acesso
            </Button>
          </RevealItem>
        </RevealGroup>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 scale-110 rounded-[48px] bg-blood/20 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[520px] w-[270px] rounded-[42px] border-4 border-ink-line bg-ink p-4 shadow-2xl"
          >
            <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-ink-line" />
            <AnimatePresence mode="wait">
              <motion.div
                key={screen.title}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-display text-2xl">{screen.title}</p>
                <div className="mt-5 space-y-3">
                  {screen.rows.map((row, i) => (
                    <motion.div
                      key={row}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      className="rounded-2xl border border-ink-line bg-ink-soft px-4 py-3 text-sm text-bone/75"
                    >
                      {row}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-center gap-2">
              {SCREENS.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Ver ${s.title}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-blood' : 'w-1.5 bg-ink-line'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
