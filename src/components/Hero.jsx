import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa'
import { TbTrendingDown, TbTrendingUp } from 'react-icons/tb'
import { brand, hero } from '../data/content'
import { EASE, stagger } from '../lib/motion'
import Button from './ui/Button'
import Check from './ui/Check'

const line = {
  hidden: { opacity: 0, y: '60%' },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const glow = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.4]), { damping: 30 })

  return (
    <section id="topo" ref={ref} className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40">
      {/* fundo: brilho vermelho que respira + grid */}
      <motion.div
        style={{ scale: glow }}
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blood/25 blur-[140px]"
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at top, black, transparent 70%)',
        }}
        className="absolute inset-0 -z-10"
      />

      <motion.div
        style={{ y, opacity }}
        className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <motion.div initial="hidden" animate="show" variants={stagger(0.12, 0.2)}>
          <motion.span
            variants={line}
            className="inline-flex items-center gap-2 rounded-full border border-blood/40 bg-blood/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blood"
          >
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-blood"
            />
            {hero.badge}
          </motion.span>

          <h1 className="mt-6 text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.88]">
            {hero.titleLines.map((text) => (
              <span key={text} className="block overflow-hidden">
                <motion.span
                  variants={line}
                  className={`block ${text === hero.highlight ? 'text-blood italic' : ''}`}
                >
                  {text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={line} className="mt-6 max-w-lg text-lg leading-relaxed text-bone/65">
            {hero.subtitle}
          </motion.p>

          <motion.div variants={line} className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#planos" size="lg">
              {hero.primaryCta}
            </Button>
            <Button href={brand.whatsapp} variant="ghost" size="lg">
              <FaWhatsapp className="h-5 w-5" />
              Falar no WhatsApp
            </Button>
          </motion.div>

          <motion.ul
            variants={stagger(0.08, 0.9)}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/50"
          >
            {hero.bullets.map((b) => (
              <motion.li key={b} variants={line} className="flex items-center gap-2">
                <Check />
                {b}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <HeroCard />
      </motion.div>

      <motion.a
        href="#planos"
        aria-label="Rolar para os planos"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="mx-auto mt-16 flex h-11 w-7 items-start justify-center rounded-full border border-ink-line pt-2"
      >
        <span className="h-2 w-1 rounded-full bg-blood" />
      </motion.a>
    </section>
  )
}

/** Card do hero com tilt seguindo o mouse (desktop) e badges flutuando. */
function HeroCard() {
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 16)
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -16)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: EASE }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-sm"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative rounded-3xl border border-ink-line bg-gradient-to-br from-ink-soft to-ink p-8"
      >
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blood/20 to-transparent opacity-60" />
        <div className="relative" style={{ transform: 'translateZ(40px)' }}>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bone/40">
            Plano anual
          </p>
          <p className="mt-3 font-display text-6xl">
            R$ 149
            <span className="font-sans text-base font-medium text-bone/50">/mês</span>
          </p>
          <p className="mt-2 text-sm text-bone/50">12x sem juros ou 5% off no PIX</p>
          <div className="mt-6 h-px bg-ink-line" />
          <ul className="mt-6 space-y-3 text-sm text-bone/70">
            {['Dieta + treino individualizados', 'Ajuste a cada 15 dias', 'App FORJA incluso'].map(
              (item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </motion.div>

      <FloatingBadge className="-left-6 top-10" delay={0}>
        <TbTrendingDown className="h-4 w-4 text-blood" />
        -14 kg em 7 meses
      </FloatingBadge>
      <FloatingBadge className="-right-4 bottom-12" delay={1.2}>
        <TbTrendingUp className="h-4 w-4 text-blood" />
        +8 kg de massa
      </FloatingBadge>
    </motion.div>
  )
}

function FloatingBadge({ children, className, delay }) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`absolute hidden items-center gap-2 rounded-2xl border border-ink-line bg-ink-soft/90 px-4 py-2 text-sm font-semibold backdrop-blur sm:flex ${className}`}
    >
      {children}
    </motion.div>
  )
}
