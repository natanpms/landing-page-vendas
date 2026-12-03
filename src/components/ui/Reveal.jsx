import { motion } from 'motion/react'
import { fadeUp, revealOnce } from '../../lib/motion'

/** Bloco que aparece ao entrar na viewport. Use `variants` para trocar o efeito. */
export default function Reveal({ as = 'div', variants = fadeUp, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag variants={variants} {...revealOnce} {...props}>
      {children}
    </Tag>
  )
}

/** Container que orquestra o stagger dos `Reveal` filhos (os filhos não repetem viewport). */
export function RevealGroup({ as = 'div', variants, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag variants={variants} {...revealOnce} {...props}>
      {children}
    </Tag>
  )
}

/** Filho de um RevealGroup: herda o estado de animação do pai. */
export function RevealItem({ as = 'div', variants = fadeUp, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag variants={variants} {...props}>
      {children}
    </Tag>
  )
}
