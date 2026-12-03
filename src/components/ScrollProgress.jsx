import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  const percent = useTransform(progress, (v) => `${Math.round(Math.min(1, Math.max(0, v)) * 100)}%`)
  const degrees = useTransform(progress, [0, 1], [0, 360])
  const ring = useMotionTemplate`conic-gradient(var(--color-blood) ${degrees}deg, rgba(255,255,255,0.1) 0deg)`
  const appear = useTransform(progress, [0, 0.04], [0, 1])

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-blood"
      />

      {/* indicador de quanto da página já foi lida — também volta ao topo */}
      <motion.a
        href="#topo"
        aria-label="Progresso da página — voltar ao topo"
        style={{ opacity: appear, scale: appear }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full p-[3px]"
      >
        <motion.span style={{ background: ring }} className="absolute inset-0 rounded-full" />
        <span className="relative grid h-full w-full place-items-center rounded-full bg-ink text-[11px] font-bold tabular-nums text-bone/80">
          <motion.span>{percent}</motion.span>
        </span>
      </motion.a>
    </>
  )
}
