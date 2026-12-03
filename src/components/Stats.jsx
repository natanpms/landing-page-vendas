import { stats } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import Counter from './ui/Counter'
import { RevealGroup, RevealItem } from './ui/Reveal'

export default function Stats() {
  return (
    <RevealGroup
      variants={stagger(0.1)}
      className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-line bg-ink-line lg:grid-cols-4"
    >
      {stats.map((s) => (
        <RevealItem key={s.label} variants={fadeUp} className="bg-ink px-6 py-8 text-center">
          <p className="font-display text-4xl text-blood sm:text-5xl">
            <Counter to={s.value} suffix={s.suffix} />
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.15em] text-bone/45">{s.label}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}
