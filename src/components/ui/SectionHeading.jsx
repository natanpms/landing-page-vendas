import { RevealGroup, RevealItem } from './Reveal'
import { stagger } from '../../lib/motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <RevealGroup
      variants={stagger(0.1)}
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${align === 'center' ? 'mx-auto' : ''}`}
    >
      {eyebrow && (
        <RevealItem
          as="span"
          className="inline-flex items-center gap-2 rounded-full border border-blood/40 bg-blood/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blood"
        >
          {eyebrow}
        </RevealItem>
      )}
      <RevealItem as="h2" className="text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
        {title}
      </RevealItem>
      {subtitle && (
        <RevealItem as="p" className="text-base leading-relaxed text-bone/60 sm:text-lg">
          {subtitle}
        </RevealItem>
      )}
    </RevealGroup>
  )
}
