import React from 'react'
import { getGroups, getMakes, makeHref } from '@/data/site'
import { A, Ext } from './Md'

/** The company's catalogue as a register: the kind of machine on the left, its makes on the right. */
export const Machines: React.FC<{ level?: 'h2' | 'h3' }> = async ({ level: H = 'h3' }) => {
  const [groups, makes] = await Promise.all([getGroups(), getMakes()])
  const other = groups.filter((g) => g.items || g.names)
  return (
    <div className="rows">
      {groups.map((g) => {
        const own = makes.filter((m) => m.group === g.slug)
        return own.length ? (
          <section className="row" key={g.slug}>
            <H>
              <A href={`/produse/${g.slug}`}>{g.title}</A>
            </H>
            <ul className="makes">
              {own.map((m) => (
                <li key={m.id}>
                  <A href={makeHref(m)}>{m.name}</A>
                </li>
              ))}
              {g.also?.map(([n, h]) => (
                <li key={h}>
                  <A href={h}>{n}</A>
                </li>
              ))}
            </ul>
          </section>
        ) : null
      })}
      <section className="row">
        <H>Alte piese</H>
        <ul className="makes">
          {other.map((g) => (
            <li key={g.slug}>
              <A href={`/produse/${g.slug}`}>{g.menu.replace(/^Piese prese/, 'Prese')}</A>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/** The eighteen kinds of tractor parts, with the company's own small pictures. */
export const Parts: React.FC = async () => (
  <ul className="parts">
    {(await getGroups())
      .find((g) => g.parts)!
      .parts!.map((p) => (
        <li key={p.href}>
          <a href={p.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" decoding="async" height={145} loading="lazy" src={p.photo.url} width={145} />
            <span>
              {p.title}
              <Ext />
            </span>
          </a>
        </li>
      ))}
  </ul>
)
