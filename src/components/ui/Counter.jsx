import { useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion, useSpring, useTransform } from 'motion/react'

/** Número que conta até `to` quando entra na tela. */
export default function Counter({ to, suffix = '', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduced = useReducedMotion()
  const value = useSpring(0, { stiffness: 50, damping: 20, restDelta: 0.5 })
  const label = useTransform(value, (v) => Math.round(v).toLocaleString('pt-BR'))

  useEffect(() => {
    if (!inView) return
    if (reduced) value.jump(to)
    else value.set(to)
  }, [inView, reduced, to, value])

  return (
    <span ref={ref} className={className}>
      <motion.span>{label}</motion.span>
      {suffix}
    </span>
  )
}
