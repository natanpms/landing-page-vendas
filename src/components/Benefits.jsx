import { motion } from 'motion/react'
import { benefits } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Stats from './Stats'

export default function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading
        eyebrow="O que você recebe"
        title={
          <>
            Nada de planilha <span className="text-blood italic">genérica</span>
          </>
        }
        subtitle="Três pilares que fazem o plano funcionar na vida real: comida que você gosta, treino que cabe na agenda e alguém do outro lado para ajustar."
      />

      <RevealGroup variants={stagger(0.12)} className="mt-16 grid gap-6 md:grid-cols-3">
        {benefits.map((b) => (
          <RevealItem
            key={b.title}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative overflow-hidden rounded-3xl border border-ink-line bg-ink-soft/60 p-8"
          >
            <div className="absolute inset-x-0 -top-24 h-24 bg-blood/40 blur-3xl transition-all duration-500 group-hover:top-0" />
            <motion.span
              whileHover={{ rotate: -10, scale: 1.1 }}
              className="relative grid h-14 w-14 place-items-center rounded-2xl border border-ink-line bg-ink text-blood"
            >
              <b.icon className="h-7 w-7" />
            </motion.span>
            <h3 className="relative mt-6 text-2xl">{b.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-bone/60">{b.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <Stats />
    </section>
  )
}
