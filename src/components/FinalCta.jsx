import { motion } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa'
import { brand } from '../data/content'
import { fadeUp, stagger } from '../lib/motion'
import Button from './ui/Button'
import { RevealGroup, RevealItem } from './ui/Reveal'

export default function FinalCta() {
  return (
    <section id="checkout" className="px-5 py-24 sm:py-32">
      <RevealGroup
        variants={stagger(0.1)}
        className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-blood/30 px-6 py-20 text-center sm:px-16"
      >
        {/* gradiente que gira devagar no fundo do bloco */}
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 -z-10 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,rgba(225,29,42,0.35),transparent_35%,rgba(225,29,42,0.25)_70%,transparent)] blur-3xl"
        />

        <RevealItem
          as="p"
          variants={fadeUp}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-blood"
        >
          Últimas vagas do mês
        </RevealItem>
        <RevealItem as="h2" variants={fadeUp} className="mt-5 text-4xl leading-[0.95] sm:text-6xl">
          Começa hoje.
          <br />
          <span className="text-blood italic">Sem achismo.</span>
        </RevealItem>
        <RevealItem as="p" variants={fadeUp} className="mx-auto mt-5 max-w-xl text-bone/60">
          Treino, dieta e um time acompanhando de perto por R$ 149/mês. 7 dias de garantia — se não
          servir para você, devolvemos.
        </RevealItem>
        <RevealItem
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#planos" size="lg">
            Ver planos
          </Button>
          {/* rótulo longo: encolhe a fonte no mobile em vez de quebrar em duas linhas */}
          <Button
            href={brand.whatsapp}
            variant="light"
            size="lg"
            className="px-5 text-xs sm:px-8 sm:text-base"
          >
            <FaWhatsapp className="h-5 w-5" />
            Tirar dúvida no WhatsApp
          </Button>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
