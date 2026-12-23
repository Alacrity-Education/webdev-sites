import React from 'react'
import { BatteryTable } from '@/components/BatteryTable'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getBrands } from '@/data/catalog'

/** One brand's batteries, range by range, with a photo of the range. `only` picks some of the ranges. */
export async function Catalog({ brand, only, priceNote }: { brand: string; only?: string[]; priceNote?: string }) {
  const found = (await getBrands()).find((b) => b.slug === brand)
  if (!found) throw new Error(`content/catalog: no brand "${brand}"`)
  const ranges = only ? found.ranges.filter((r) => only.includes(r.title)) : found.ranges
  return (
    <section className="band">
      <div className="wrap stack">
        {priceNote && (
          <p className="price-note">
            <Md>{priceNote}</Md>
          </p>
        )}
        {ranges.map((r) => (
          <section className={`range${r.photo ? '' : ' range-plain'}`} key={r.title}>
            <div className="range-head">
              <h2>{joined(r.title)}</h2>
              {r.note && (
                <p>
                  <Md>{r.note}</Md>
                </p>
              )}
              {r.photo && (
                <figure>
                  <Picture media={r.photo} />
                  <figcaption>{joined(r.caption ?? r.photo.alt)}</figcaption>
                </figure>
              )}
            </div>
            <BatteryTable items={r.items} label={r.title} />
          </section>
        ))}
      </div>
    </section>
  )
}
