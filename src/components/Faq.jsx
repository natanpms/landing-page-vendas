import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiPlus } from 'react-icons/fi'
import { faq } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="duvidas" className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />

      <RevealGroup variants={stagger(0.06)} className="mt-14 divide-y divide-ink-line border-y border-ink-line">
        {faq.map((item, i) => {
          const isOpen = open === i
          return (
            <RevealItem key={item.q} variants={fadeUp}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-sans text-base font-semibold normal-case tracking-normal text-bone/90">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0, color: isOpen ? '#e11d2a' : '#71717a' }}
                    className="text-2xl leading-none"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-10 text-sm leading-relaxed text-bone/60">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </RevealItem>
          )
        })}
      </RevealGroup>
    </section>
  )
}
