import { motion } from 'motion/react'
import { marquee } from '../data/content'

/** Faixa infinita: a lista é duplicada e o conjunto desloca -50% em loop. */
export default function Marquee() {
  const items = [...marquee, ...marquee]

  return (
    /* overflow-hidden é obrigatório: a faixa duplicada é mais larga que a viewport */
    <div className="overflow-hidden border-y border-ink-line bg-ink-soft/40 py-5">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-10"
        aria-hidden
      >
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-display text-2xl uppercase text-bone/35"
          >
            {item}
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blood" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
