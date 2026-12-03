import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { steps } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

/** O marcador tem 36px: a trilha fica no centro dessa coluna (18px) em qualquer tela. */
const TRACK_X = 'left-[18px]'

export default function Steps() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Como funciona"
        title={
          <>
            Do clique ao <span className="text-blood italic">resultado</span>
          </>
        }
        subtitle="Quatro passos. O primeiro leva dois minutos."
      />

      <div ref={ref} className="relative mt-16">
        {/* trilha que preenche conforme a seção rola */}
        <div className={`absolute ${TRACK_X} top-5 bottom-5 w-px bg-ink-line`} aria-hidden />
        <motion.div
          style={{ scaleY: progress }}
          className={`absolute ${TRACK_X} top-5 bottom-5 w-px origin-top bg-blood`}
          aria-hidden
        />

        <RevealGroup variants={stagger(0.15)} as="ol" className="space-y-10">
          {steps.map((step, i) => (
            <RevealItem as="li" key={step.title} variants={fadeUp} className="flex gap-5">
              <motion.span
                whileInView={{ scale: [0.6, 1.15, 1] }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-blood bg-ink font-display text-sm text-blood"
              >
                {i + 1}
              </motion.span>
              <div className="pt-1">
                <h3 className="text-2xl leading-none">{step.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-bone/60">{step.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
