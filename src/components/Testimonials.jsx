import { FaQuoteLeft } from 'react-icons/fa'
import { testimonials } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)

export default function Testimonials() {
  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Depoimentos"
        title={
          <>
            Quem já <span className="text-blood italic">mudou</span>
          </>
        }
        subtitle="Resultados reais levam tempo e constância. Estes são de alunos com 4 meses ou mais de acompanhamento."
      />

      <RevealGroup
        variants={stagger(0.08)}
        className="snap-row mt-16 -mx-5 gap-4 px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
      >
        {testimonials.map((t) => (
          <RevealItem
            key={t.name}
            variants={fadeUp}
            whileHover={{ y: -6, rotate: -0.6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="flex min-w-[82%] shrink-0 snap-center flex-col rounded-3xl border border-ink-line bg-ink-soft/50 p-7 md:min-w-0 md:shrink"
          >
            <FaQuoteLeft className="h-6 w-6 text-blood/30" aria-hidden />
            <p className="mt-4 text-sm leading-relaxed text-bone/70">{t.text}</p>
            <div className="mt-6 flex items-center gap-3 border-t border-ink-line pt-5">
              <span
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-full bg-blood/15 font-display text-sm text-blood"
              >
                {initials(t.name)}
              </span>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-bone/45">{t.result}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
