import React from 'react'
import { Photo } from '@/components/Photo'
import { getPromos, photoOf } from '@/data/site'
import { num, t } from '@/strings'
import type { Lang } from '@/types'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps, Source } from './Section'

const Price: React.FC<{ lang: Lang; old: number; promo: number }> = ({ lang, old, promo }) => (
  <p className="price">
    <span>
      <span className="sr">{t(lang).oldPrice}: </span>
      <s>{num(old)}&nbsp;€</s>
    </span>{' '}
    <span>
      <span className="sr">{t(lang).newPrice}: </span>
      <strong>{num(promo)}&nbsp;€</strong>
    </span>
  </p>
)

/** Offers exactly as published. `only` picks a few by Romanian name, for the front page. */
export const Prices = async ({
  only,
  kind,
  note,
  actions,
  source,
  ...section
}: SectionProps & { only?: string[]; kind?: 'house' | 'other'; note: string; actions?: Action[]; source?: string }) => {
  const { lang } = section
  const s = t(lang)
  const all = await getPromos()
  const items = only
    ? only.map((n) => {
        const found = all.find((p) => p.name.ro === n)
        if (!found) throw new Error(`content/models/promos.json: no "${n}"`)
        return found
      })
    : all.filter((p) => (kind === 'house' ? !!p.use : !p.use))
  return (
    <Section {...section}>
      <ul className={only ? 'prices prices-short' : 'prices'}>
        {items.map((p) => (
          <li key={p.name.ro}>
            {!only && <Photo photo={photoOf(p, lang)} />}
            <div className="price-row">
              <div>
                <h3>{p.name[lang]}</h3>
                <p>{[p.area && `${p.area} m²`, p.use && `${s.idealFor} ${s.use[p.use]}`].filter(Boolean).join(' · ')}</p>
              </div>
              {p.promo && <Price lang={lang} old={p.old!} promo={p.promo} />}
            </div>
            {p.variants?.map((v) => (
              <div className="price-row price-variant" key={v.d}>
                <p>
                  {s.diameter} {v.d}&nbsp;mm
                </p>
                <Price lang={lang} old={v.old} promo={v.promo} />
              </div>
            ))}
            {!only && (
              <details>
                <summary>
                  {s.includes}
                  <span className="sr">: {p.name[lang]}</span>
                </summary>
                <ul>
                  {p.includes[lang].map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ul>
      <p className="price-note">{note}</p>
      <Buttons actions={actions} lang={lang} />
      <Source lang={lang}>{source}</Source>
    </Section>
  )
}
