import { PageHead } from '@/site/components/ui'
import { FESTIVALS } from '@/site/festivals'
import { formatRange } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/festivaluri',
  'Festivaluri',
  'Face of Dance, Stelele Cetății, Deva Music Star, Liviu Oros și celelalte festivaluri ale Centrului Cultural „Drăgan Muntean” Deva.',
)

/** Names from the official "Despre Noi" page; dates and editions from the 2026 agenda. */
const MORE: [string, string?][] = [
  ['Festivalul-Concurs Național „Drăgan Muntean”', 'ediția a XIII-a, 23–24 aprilie 2026'],
  ['Deva Greek Fest', 'ediția a II-a, 26–27 iunie 2026'],
  ['Festivalul Internațional de Folclor „Carpatica”', 'ediția a XXV-a, 10–12 iulie 2026'],
  ['Festivalul Copiilor „Boom Party”', '7–9 august 2026'],
  ['Festivalul de Folclor al Cetății'],
  ['Deva Jazz Fest'],
  ['Deva Medieval Fest'],
  ['Festivalul „DEVAră”'],
  ['Festivalul „Folk la Cetate”'],
  ['Festivalul Istoric Educativ'],
]

export default function Festivals() {
  return (
    <>
      <PageHead
        lead="Patru concursuri naționale cu înscriere, plus festivaluri de muzică, folclor și istorie."
        title="Festivaluri"
      />
      <section className="band">
        <div className="wrap">
          <h2>Concursuri cu înscriere</h2>
          <ul className="fests">
            {FESTIVALS.map((f) => (
              <li key={f.slug}>
                <a href={`/festivaluri/${f.slug}`}>
                  <h3>{f.name}</h3>
                  <span className="fest-lead">{f.who}.</span>
                  <span className="fest-date">
                    {f.edition}
                    <br />
                    {formatRange(f.start, f.end)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p>Înscrierile pentru edițiile din 2026 s-⁠au încheiat.</p>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Alte festivaluri</h2>
          <ul className="rows two">
            {MORE.map(([n, d]) => (
              <li key={n}>
                <strong>{n}</strong>
                {d && <span>{d}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
