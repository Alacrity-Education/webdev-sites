import React from 'react'
import { getMap } from './content'
import { keep } from './ui'

/** Romania with a dot for every place in the published programmes. The outline is a file: it is large. */
export async function VillageMap({ places }: { places?: boolean }) {
  const m = await getMap()
  const counties = [...new Set(m.places.map((p) => p.county))].sort(
    (a, b) =>
      m.places.filter((p) => p.county === b).length - m.places.filter((p) => p.county === a).length ||
      a.localeCompare(b, 'ro'),
  )
  const span = (y: number[]) => (y.length > 2 ? `${y[0]}, ${y[1]}, … ${y.at(-1)}` : y.join(', '))
  return (
    <div className="map">
      <figure>
        <svg
          viewBox={`0 0 ${m.width} ${m.height}`}
          role="img"
          aria-label={`Harta României cu ${m.places.length} de localități din ${counties.length} județe în care a jucat Cultură’n Șură`}
        >
          <image href="/harta-judete.svg" width={m.width} height={m.height} />
          {m.places.map((p) => (
            <circle key={p.name + p.county} cx={p.x} cy={p.y} r={p.years.length > 1 ? 9 : 6}>
              <title>{`${p.name}, ${p.county}: ${p.years.join(', ')}`}</title>
            </circle>
          ))}
          {m.labels.map((l) => (
            <text key={l.text} x={l.x} y={l.y}>
              {l.text}
            </text>
          ))}
        </svg>
        <figcaption>
          Punctele mari sunt localitățile în care s-a revenit în cel puțin doi ani. Limitele județelor: geoBoundaries; coordonate:
          GeoNames.
        </figcaption>
      </figure>
      {places && (
        <dl className="places">
          {counties.map((c) => (
            <div key={c}>
              <dt>{c}</dt>
              <dd>
                <ul>
                  {m.places
                    .filter((p) => p.county === c)
                    .sort((a, b) => a.name.localeCompare(b.name, 'ro'))
                    .map((p) => (
                      <li key={p.name}>
                        {keep(p.name)} <span>{p.years.length > 3 ? span(p.years) : p.years.join(', ')}</span>
                      </li>
                    ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
