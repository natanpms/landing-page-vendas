import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FiArrowUpRight } from 'react-icons/fi'
import { brand, nav } from '../data/content'
import { EASE, fadeUp, stagger } from '../lib/motion'
import Button from './ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  // o menu mobile cobre a tela: travar o scroll do body evita rolar o conteúdo atrás
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        animate={{
          backgroundColor: scrolled ? 'rgba(8,8,10,0.85)' : 'rgba(8,8,10,0)',
          borderColor: scrolled ? 'rgba(38,38,44,1)' : 'rgba(38,38,44,0)',
        }}
        transition={{ duration: 0.3 }}
        className="border-b backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
          <a
            href="#topo"
            className="flex min-w-0 shrink items-center font-display text-xl uppercase tracking-tight"
          >
            {brand.name}
            <span className="text-blood">.</span>
            <span className="ml-1 hidden font-sans text-[10px] font-semibold tracking-[0.3em] text-bone/40 sm:inline">
              {brand.suffix}
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm font-medium text-bone/70 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-blood transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            {/* o display vive no wrapper: `hidden` na className do Button conflitaria com o
                `inline-flex` da base dele */}
            <div className="hidden lg:block">
              <Button href="#planos">Quero começar</Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Abrir menu"
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-ink-line lg:hidden"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-5 bg-bone"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-5 bg-bone"
              />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-x-0 top-[72px] bottom-0 border-t border-ink-line bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={stagger(0.06, 0.08)}
              className="flex h-full flex-col gap-1 overflow-y-auto px-5 py-6"
            >
              {nav.map((item) => (
                <motion.li key={item.href} variants={fadeUp}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-ink-line/60 py-4 font-display text-3xl uppercase text-bone/85 active:text-blood"
                  >
                    {item.label}
                    <FiArrowUpRight className="h-5 w-5 text-blood" />
                  </a>
                </motion.li>
              ))}
              <motion.li variants={fadeUp} className="mt-6">
                <Button
                  href="#planos"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Quero começar
                </Button>
              </motion.li>
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
