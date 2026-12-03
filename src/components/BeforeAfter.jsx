import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { transformations } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'

/**
 * Galeria horizontal: a seção é alta, o conteúdo fica sticky e a fileira de cards
 * anda no eixo X conforme a página rola. A distância é medida (não chutada em %),
 * senão o último card nunca chega na borda em telas largas.
 */
export default function BeforeAfter() {
  const sectionRef = useRef(null)
  const rowRef = useRef(null)
  const [travel, setTravel] = useState(0)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) {
      setTravel(0)
      return
    }

    // medir é justamente o caso em que o setState no efeito é necessário
    const measure = () => {
      const el = rowRef.current
      if (el) setTravel(Math.max(0, el.scrollWidth - el.clientWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [reduced])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -travel]), {
    stiffness: 120,
    damping: 30,
    restDelta: 0.5,
  })
  const zoom = useTransform(scrollYProgress, [0, 1], [1.15, 1])

  return (
    <section
      id="resultados"
      ref={sectionRef}
      style={{ height: `calc(100dvh + ${travel}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden py-20">
        <RevealGroup variants={stagger(0.1)} className="mx-auto w-full max-w-6xl px-5">
          <RevealItem
            as="span"
            variants={fadeUp}
            className="inline-flex rounded-full border border-blood/40 bg-blood/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blood"
          >
            Antes e depois
          </RevealItem>
          <RevealItem as="h2" variants={fadeUp} className="mt-5 text-4xl sm:text-6xl">
            Resultado é <span className="text-blood italic">processo</span>
          </RevealItem>
          <RevealItem as="p" variants={fadeUp} className="mt-3 max-w-md text-sm text-bone/50">
            Role para ver as transformações. Fotos ilustrativas (Unsplash) — exemplo de layout.
          </RevealItem>
        </RevealGroup>

        <motion.div
          ref={rowRef}
          style={{ x }}
          className={`mt-10 flex gap-5 px-5 ${reduced ? 'snap-row' : ''}`}
        >
          {transformations.map((t) => (
            <article
              key={t.name}
              className="w-[260px] shrink-0 snap-start sm:w-[340px]"
            >
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-line bg-ink-line">
                <Shot src={t.before} alt={`${t.name} antes da consultoria`} label="Antes" zoom={zoom} />
                <Shot
                  src={t.after}
                  alt={`${t.name} depois da consultoria`}
                  label="Depois"
                  zoom={zoom}
                  highlight
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="font-display text-xl uppercase">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.15em] text-bone/40">{t.time}</p>
              </div>
              <p className="mt-1 text-sm font-semibold text-blood">{t.result}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Shot({ src, alt, label, zoom, highlight = false }) {
  return (
    <figure className="relative aspect-[3/4] overflow-hidden bg-ink">
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ scale: zoom }}
        className="h-full w-full object-cover"
      />
      <figcaption
        className={`absolute bottom-2 left-2 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${
          highlight ? 'bg-blood text-white' : 'bg-ink/80 text-bone/70'
        }`}
      >
        {label}
      </figcaption>
    </figure>
  )
}
