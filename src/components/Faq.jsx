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
          const Icon = item.icon
          return (
            <RevealItem key={item.q} variants={fadeUp}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="group flex w-full items-center gap-4 py-5 text-left"
                >
                  <motion.span
                    animate={{
                      backgroundColor: isOpen ? 'rgba(225,29,42,0.15)' : 'rgba(255,255,255,0.04)',
                      color: isOpen ? '#e11d2a' : '#a1a1aa',
                      scale: isOpen ? 1.08 : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>

                  <span className="flex-1 font-sans text-base font-semibold normal-case tracking-normal text-bone/90">
                    {item.q}
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 135 : 0, color: isOpen ? '#e11d2a' : '#71717a' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="shrink-0"
                    aria-hidden
                  >
                    <FiPlus className="h-5 w-5" />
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
                    <p className="pb-5 pl-14 pr-10 text-sm leading-relaxed text-bone/60">
                      {item.a}
                    </p>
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
