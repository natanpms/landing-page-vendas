import { motion } from 'motion/react'

const styles = {
  primary:
    'bg-blood text-white shadow-[0_10px_40px_-12px] shadow-blood/80 hover:bg-blood-dark',
  ghost: 'border border-ink-line text-bone hover:border-blood hover:text-white',
  light: 'bg-bone text-ink hover:bg-white',
}

const sizes = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

/** Renderiza <a> por padrão (CTA sempre é link de checkout/WhatsApp). */
export default function Button({
  as = 'a',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Tag = motion[as] ?? motion.a
  const external = props.href?.startsWith('http')

  return (
    <Tag
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold uppercase tracking-wide transition-colors ${styles[variant]} ${sizes[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : null)}
      {...props}
    >
      {children}
    </Tag>
  )
}
