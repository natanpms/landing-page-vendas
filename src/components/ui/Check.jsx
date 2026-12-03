import { FiCheck } from 'react-icons/fi'

/** Marcador de item incluso — repetido em hero, planos e app. */
export default function Check({ className = '' }) {
  return (
    <span
      aria-hidden
      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blood/15 text-blood ${className}`}
    >
      <FiCheck className="h-3 w-3" />
    </span>
  )
}
