import Link from 'next/link'
import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { brandPath, fullName, getModels, photo, range } from '@/data/site'
import { num, T } from '@/i18n'
import type { Dim, Model } from '@/types'
import { Finder as FinderClient, type Row } from './Finder'
import { Section, type SectionProps } from './Section'

/** Cargo spaces drawn at one scale: length × height, as in the brochures. */
export const Scale: React.FC<SectionProps & { picks: { model: string; i: number }[]; note: string; link: { label: string; href: string } }> = async ({
  picks, note, link, ...section
}) => {
  const { brands, models } = await getModels()
  const items = picks.map(({ model, i }) => {
    const m = models.find((x) => `${x.brand}-${x.slug}` === model)!
    return { m, name: fullName(m, brands), l: m.cargoL![i]!, h: m.cargoH![i]!, v: m.useful![i]! }
  })
  const longest = Math.max(...items.map((x) => x.l))
  const total = items.reduce((a, x) => a + x.l, 0)
  return (
    <Section {...section}>
      <ul className="scale">
        {items.map(({ m, name, l, h, v }) => (
          <li key={name} style={{ '--part': l / total, '--share': l / longest } as React.CSSProperties}>
            <Link href={`${brandPath(m.brand, section.lang)}#${m.slug}`}>
              <span className="box" style={{ aspectRatio: `${l} / ${h}` }}>
                <b>{num(v, section.lang)} m³</b>
              </span>
              <span className="scale-name">{name}</span>
              <span className="scale-size">
                {num(l, section.lang)} × {num(h, section.lang)}&nbsp;mm
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="note">
        <Md lang={section.lang}>{note}</Md>
      </p>
      <p className="actions">
        <A className="btn btn-line" href={link.href}>
          {link.label}
        </A>
      </p>
    </Section>
  )
}

export const Brands: React.FC<SectionProps & { except?: string; compact?: boolean }> = async ({ except, compact, ...section }) => {
  const { brands, models } = await getModels()
  const { lang } = section
  const show = brands.filter((b) => b.slug !== except)
  return (
    <Section {...section}>
      <ul className={compact ? 'brands compact' : 'brands'}>
        {show.map((b) => {
          const own = models.filter((m) => m.brand === b.slug)
          return (
            <li key={b.slug}>
              <Link href={brandPath(b.slug, lang)}>
                {!compact && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" height={456} loading="lazy" src={photo(own[own.length > 1 ? 1 : 0]!)} width={760} />
                )}
                <strong>{b.name}</strong>
                {!compact && (
                  <>
                    <span>{own.map((m) => m.name).join(', ')}</span>
                    <span className="vol">{range(own, lang)}</span>
                  </>
                )}
              </Link>
            </li>
          )
        })}
        {!compact && (
          <li className="other">
            <p>
              <strong>{T[lang].otherMake}</strong>
              <Md lang={lang}>{T[lang].otherMakeText}</Md>
            </p>
          </li>
        )}
      </ul>
    </Section>
  )
}

export const Finder: React.FC<SectionProps> = async (section) => {
  const { brands, models } = await getModels()
  const rows: Row[] = models
    .flatMap((m) =>
      (m.useful ?? []).map((v, i) => ({
        key: `${m.brand}-${m.slug}-${i}`,
        name: fullName(m, brands),
        href: `${brandPath(m.brand, section.lang)}#${m.slug}`,
        useful: v!,
        initial: m.initial?.[i] ?? null,
        l: m.cargoL![i]!,
        w: m.cargoW![i]!,
        h: m.cargoH![i]!,
        payload: m.payload?.[i] ?? null,
      })),
    )
    .sort((a, b) => a.useful - b.useful || a.name.localeCompare(b.name, 'ro'))
  return (
    <Section {...section}>
      <FinderClient lang={section.lang} rows={rows} />
    </Section>
  )
}

const ORDER: Dim[] = ['initial', 'useful', 'cargoL', 'cargoW', 'arches', 'cargoH', 'rearDoor', 'sideDoor', 'payload', 'gvw', 'wheelbase', 'length', 'height']

const Dimensions: React.FC<{ m: Model; name: string; lang: SectionProps['lang'] }> = ({ m, name, lang }) => {
  const t = T[lang]
  const n = m.wheelbase!.length
  const dims = ORDER.filter((d) => m[d]?.some((v) => v !== null))
  const label = (d: Dim) => t.rows[d] + (d === 'arches' && m.axle ? `, ${t.axle[m.axle]}` : '')
  const value = (d: Dim, i: number) => {
    const v = m[d]![i]
    return v === null || v === undefined ? <span className="muted">{t.notGiven}</span> : num(v, lang)
  }
  const cols = Array.from({ length: n }, (_, i) => i)
  return (
    <div className="dims" data-cols={n}>
      <table>
        <caption>{joined(t.table(name, m.year))}</caption>
        <tbody>
          {dims.map((d) => (
            <tr className={d === 'useful' ? 'key' : undefined} key={d}>
              <th scope="row">{label(d)}</th>
              {cols.map((i) => (
                <td key={i}>{value(d, i)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="dims-narrow">
        <h3>{joined(t.table(name, m.year))}</h3>
        {cols.map((i) => (
          <details key={i} open={i === 0}>
            <summary>
              {num(m.useful![i]!, lang)} {t.volume}
              {m.payload?.[i] ? `, ${num(m.payload[i], lang)}\u00a0kg` : ''}
            </summary>
            <dl>
              {dims.map((d) => (
                <div key={d}>
                  <dt>{label(d)}</dt>
                  <dd>{value(d, i)}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </div>
  )
}

/** Every model of one make: photo, equipment, dimensions, brochure. */
export const Models: React.FC<SectionProps & { brand: string }> = async ({ brand, lang }) => {
  const t = T[lang]
  const { brands, models } = await getModels()
  const own = models.filter((m) => m.brand === brand)
  return (
    <section className="band">
      <div className="wrap">
        {own.length > 1 && (
          <ul className="jump">
            {own.map((m) => (
              <li key={m.slug}>
                <a href={`#${m.slug}`}>
                  {m.name} <span>{range([m], lang)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="confirm">
          <Md lang={lang}>{t.confirm}</Md>
        </p>
        {own.map((m) => {
          const name = fullName(m, brands)
          return (
            <article className="model" id={m.slug} key={m.slug}>
              <div className="model-head">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={name} height={456} loading="lazy" src={photo(m)} width={760} />
                <div className="prose">
                  <h2>{name}</h2>
                  <p>{joined(t.use[m.unit])}</p>
                  <dl className="equip">
                    <div>
                      <dt>{t.base}</dt>
                      <dd>
                        {t.drive[m.drive]}, {joined(t.doors[m.rearDoors])}
                      </dd>
                    </div>
                    <div>
                      <dt>{t.unitLabel}</dt>
                      <dd>{joined(t.unit[m.unit])}</dd>
                    </div>
                  </dl>
                  {m.unit === 'cabin' && <p>{joined(t.farma)}</p>}
                  {m.brand === 'iveco' && <p>{joined(t.daily)}</p>}
                  <p>
                    <A href={`https://davidson.ro/incinte-izoterme-${m.brand}-${m.slug}.pdf`} lang={lang}>
                      {t.brochure(name)}
                    </A>
                    <br />
                    <Md lang={lang}>{t.call}</Md>
                  </p>
                </div>
              </div>
              <Dimensions lang={lang} m={m} name={name} />
            </article>
          )
        })}
      </div>
    </section>
  )
}
