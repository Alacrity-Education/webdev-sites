import React from 'react'
import { A, joined } from '@/components/Md'
import { Packshot } from '@/components/Picture'
import { getProducts, productHref } from '@/data/site'
import { t } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** One group of products with every version, its fat content and pack sizes. */
export async function Range({ group, ...section }: SectionProps & { group: string }) {
  const { lang } = section
  const products = (await getProducts()).filter((p) => p.group === group)
  if (!products.length) throw new Error(`content/pages: no product in group "${group}"`)
  return (
    <Section {...section}>
      <ul className="range">
        {products.map((p) => (
          <li key={p.id}>
            {p.variants[0]!.images ? (
              <Packshot images={p.variants[0]!.images!.slice(0, 1)} lang={lang} />
            ) : (
              <p className="packshot no-photo">{t(lang).noPhoto}</p>
            )}
            <div>
              <h3>
                <A href={productHref(p, lang)} lang={lang}>
                  {p.short[lang]}
                </A>
              </h3>
              <ul className="sizes">
                {p.variants.map((v) => (
                  <li key={v.name.ro}>
                    {p.variants.length > 1 && <strong>{joined(v.name[lang])}</strong>}
                    {v.fat && !v.name[lang].includes(v.fat[lang]) && <span>{joined(`${t(lang).fat.toLowerCase()} ${v.fat[lang]}`)}</span>}
                    <span>{joined(v.packs[lang])}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
