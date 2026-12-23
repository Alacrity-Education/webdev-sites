import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { getBrands } from '@/data/site'
import type { Lang } from '@/types'
import { Section, type SectionProps } from './Section'

/** All brands with the lines the company lists for each. A brand with a published range has its own page. */
export const Brands = async ({ lang, note, ...section }: SectionProps & { lang: Lang; note?: string }) => {
  const en = lang === 'en'
  const brands = await getBrands()
  return (
    <Section {...section}>
      <ul className="brands">
        {brands.map((b) => (
          <li id={b.slug} key={b.slug}>
            <h3>{!en && b.groups ? <Link href={`/distributie/${b.slug}`}>{b.name}</Link> : b.name}</h3>
            <ul className="bullets">
              {(en ? b.linesEn : b.lines).map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
            <p className="brand-link">
              {en ? (
                b.catalog ? (
                  <A href={`${b.catalog}&lang=en`}>{`${b.name} products`}</A>
                ) : (
                  b.site && <A href={b.site}>{`${b.name} website`}</A>
                )
              ) : b.groups ? (
                <Link href={`/distributie/${b.slug}`}>
                  Vedeți gama<span className="sr"> {b.name}</span>
                </Link>
              ) : (
                b.site && <A href={b.site}>{`Site-ul ${b.name}`}</A>
              )}
            </p>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}

/** The range of one brand, as grouped in the company's catalogue. */
export const BrandRange = async ({ brand, note }: { brand: string; note?: string }) => {
  const b = (await getBrands()).find((x) => x.slug === brand)
  if (!b?.groups) throw new Error(`content/brands: "${brand}" has no range`)
  return (
    <>
      {b.groups.map((g, i) => (
        <Section id={`grupa-${i + 1}`} intro={g.intro ? [g.intro] : undefined} key={g.name} title={g.name} tone={i % 2 ? 'pale' : undefined}>
          <ul className="range">
            {g.items.map((r) => (
              <li key={r.name}>
                <h3>{r.href ? <A href={r.href}>{r.name}</A> : r.name}</h3>
                {r.text && (
                  <p>
                    <Md>{r.text}</Md>
                  </p>
                )}
                {r.items && <p>{joined(r.items.join(' · '))}</p>}
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <div className="wrap range-end">
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
        <Buttons
          actions={[
            { label: 'Cerere de ofertă', href: '/cerere-de-oferta' },
            { label: 'Toate mărcile', href: '/distributie' },
          ]}
        />
      </div>
    </>
  )
}
