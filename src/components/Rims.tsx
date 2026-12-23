import Link from 'next/link'
import React from 'react'
import type { Rim } from '@/types'
import { Picture } from './Picture'
import { Profile } from './Profile'

const NB = '\u00a0'
const range = (r: Rim) => {
  const w = r.sizes.map((s) => s.wheel)
  const [a, b] = [Math.min(...w), Math.max(...w)]
  return a === b ? `${a}″` : `${a}″ to ${b}″`
}

/** Every cross-section side by side at one scale. */
export const Profiles: React.FC<{ rims: Rim[] }> = ({ rims }) => (
  <ul className="profiles">
    {rims.map((r) => (
      <li key={r.slug}>
        <Link href={`/rims#${r.slug}`}>
          <Profile rim={r} />
          <strong>
            {r.name} <span className="code">{r.code}</span>
          </strong>
          <span>{range(r).replace(/ /g, NB)}</span>
          <span>
            {r.brake}
            {r.ebike && (
              <>
                , <span className="keep">e-bike ready</span>
              </>
            )}
          </span>
        </Link>
      </li>
    ))}
  </ul>
)

/** Which rim is made for which wheel size, with its weight. */
export const Matrix: React.FC<{ rims: Rim[] }> = ({ rims }) => {
  const wheels = [...new Set(rims.flatMap((r) => r.sizes.map((s) => s.wheel)))].sort((a, b) => a - b)
  return (
    <table className="matrix">
      <caption className="sr">Weight of each rim in grams, by wheel size</caption>
      <thead>
        <tr>
          <th scope="col">Rim</th>
          {wheels.map((w) => (
            <th key={w} scope="col">
              {w}″
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rims.map((r) => (
          <tr key={r.slug}>
            <th scope="row">
              <a href={`#${r.slug}`}>
                {r.name} <span className="code">{r.code}</span>
              </a>
            </th>
            {wheels.map((w) => {
              const s = r.sizes.find((x) => x.wheel === w)
              return (
                <td data-none={!s || undefined} key={w}>
                  <span aria-hidden="true" className="at">
                    {w}″
                  </span>
                  {s ? `${s.grams}${NB}g` : <span className="sr">not listed</span>}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const Rows: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl>
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)

export const RimSheet: React.FC<{ rim: Rim }> = ({ rim: r }) => (
  <article className="rim" id={r.slug}>
    <h2>
      {r.name} <span className="code">{r.code}</span>
    </h2>
    <div className="rim-facts">
      <table>
        <thead>
          <tr>
            <th scope="col">Wheel</th>
            <th scope="col">Size</th>
            <th scope="col">Weight</th>
          </tr>
        </thead>
        <tbody>
          {r.sizes.map((s) => (
            <tr key={s.wheel}>
              <th scope="row">{s.wheel}″</th>
              <td>{s.size}</td>
              <td>
                {s.grams}
                {NB}g
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Rows
        rows={[
          ['Spoke holes', r.holes.join(', ')],
          ['Tyre', r.tyre],
          ['Brake', r.brake],
          ['Specifications', `Powder coating, pin joint${r.ebike ? ', e-bike ready' : ''}`],
          ['Options', r.options.join(', ')],
        ]}
      />
    </div>
    <div className="rim-pictures">
      {r.wheels && <Picture className="wheels" media={r.wheels} sizes="(min-width: 64rem) 44rem, 100vw" />}
      <Picture media={r.section} sizes="(min-width: 64rem) 22rem, 50vw" />
      <div className="drawing">
        <Profile dims rim={r} />
      </div>
    </div>
  </article>
)
