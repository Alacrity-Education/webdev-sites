import React from 'react'
import { A } from '@/components/Md'
import { getGroups, PRODUCTS_PATH } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The product groups: three packs of each, or the names when there is no picture. */
export const Groups: React.FC<SectionProps> = async (section) => {
  const { lang } = section
  return (
    <Section {...section}>
      <ul className="groups">
        {(await getGroups()).map((g) => {
          const covers = g.items.filter((i) => i.cover && i.image)
          const names = g.items.map((i) => i.name[lang]).filter((n) => !n.includes(',')).slice(0, covers.length ? 4 : undefined)
          return (
            <li key={g.id.ro}>
              <A className="group" href={`${PRODUCTS_PATH[lang]}#${g.id[lang]}`} lang={lang}>
                <div className="group-shot">
                  {covers.map((i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" height={i.image!.height} key={i.image!.url} loading="lazy" src={i.image!.url} width={i.image!.width} />
                  ))}
                  {!covers.length && <span className="group-names">{names.join(', ').toLowerCase()}</span>}
                </div>
                <h3>{g.name[lang]}</h3>
                <p>
                  {g.items.length} {lang === 'ro' ? 'produse' : 'products'}
                  {covers.length > 0 && names.length > 0 && `: ${names.join(', ').toLowerCase()}${g.items.length > names.length ? '…' : ''}`}
                </p>
              </A>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
