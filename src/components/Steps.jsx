import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { steps } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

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

      <div ref={ref} className="relative mt-16 pl-10 sm:pl-16">
        {/* trilha que preenche conforme a seção rola */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-ink-line sm:left-7" aria-hidden />
        <motion.div
          style={{ scaleY: progress }}
          className="absolute left-4 top-2 bottom-2 w-px origin-top bg-blood sm:left-7"
          aria-hidden
        />

        <RevealGroup variants={stagger(0.15)} as="ol" className="space-y-12">
          {steps.map((step, i) => (
            <RevealItem as="li" key={step.title} variants={fadeUp} className="relative">
              <motion.span
                whileInView={{ scale: [0.6, 1.15, 1] }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5 }}
                className="absolute -left-10 top-0 grid h-8 w-8 place-items-center rounded-full border border-blood bg-ink font-display text-sm text-blood sm:-left-16 sm:h-9 sm:w-9"
              >
                {i + 1}
              </motion.span>
              <h3 className="text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-bone/60">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
