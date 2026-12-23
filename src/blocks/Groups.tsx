import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCatalog } from '@/data/catalog'
import { Section, type SectionProps } from './Section'

/** The six groups of the shop, each with its photo and its brands. */
export async function Groups(section: SectionProps) {
  return (
    <Section {...section}>
      <ul className="groups">
        {(await getCatalog()).map((g) => (
          <li key={g.slug}>
            <Picture media={g.image} />
            <div>
              <h3>
                <A href={`/magazin/${g.slug}`}>{joined(g.title)}</A>
              </h3>
              <ul>
                {g.brands.map((b) => (
                  <li key={b.slug}>
                    <A href={`/magazin/${g.slug}/${b.slug}`}>{b.short ?? b.title}</A>
                  </li>
                ))}
                {g.custom && (
                  <>
                    <li>
                      <A href="/magazin/oferte-speciale#oferte-curente">Oferte curente</A>
                    </li>
                    <li>
                      <A href="/magazin/oferte-speciale#materiale-promotionale">Materiale promoționale</A>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
