import { brand, nav } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-ink-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl uppercase">
            {brand.name}
            <span className="text-blood">.</span>
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-bone/40">
            Projeto de exemplo. Marca, preços, depoimentos e resultados são fictícios e servem
            apenas para demonstrar o layout.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/55">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-blood">
              {item.label}
            </a>
          ))}
          <a href={brand.instagram} target="_blank" rel="noreferrer" className="hover:text-blood">
            Instagram
          </a>
        </nav>
      </div>
    </footer>
  )
}
