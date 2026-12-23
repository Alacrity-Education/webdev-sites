import { groups } from '@/lib/data'
import type { Lang } from '@/lib/routes'
import { Drawing } from './Drawing'

/** The product groups as goods on a shelf. Each one leads to its part of the product list. */
export const Rack = ({ lang, href }: { lang: Lang; href: string }) => (
  <ul className="rack">
    {groups.map((g) => (
      <li key={g.id}>
        <a href={`${href}#${g.id}`}>
          <Drawing id={g.id} />
          <span className="rack-label"><strong>{g.name[lang]}</strong><span>{g.short[lang]}</span></span>
        </a>
      </li>
    ))}
  </ul>
)
