import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { FESTIVALS } from '@/site/festivals'
import { formatRange } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/festivaluri',
  'Festivaluri',
  'Cele șapte festivaluri organizate de Centrul Cultural Sighetu Marmației, de la „Paști în Maramureș” la „Marmația”.',
)

export default async function Festivals() {
  const items = await Promise.all(
    FESTIVALS.map(async (f) => ({ f, pic: await photo(f.photos[0]!) })),
  )
  return (
    <>
      <PageHead
        lead="Șapte festivaluri într-⁠un an, de la Paști până după Crăciun."
        title="Festivaluri"
      />
      <section className="band">
        <div className="wrap">
          <ul className="cards three">
            {items.map(({ f, pic }) => (
              <li className="card" key={f.slug}>
                <a href={`/festivaluri/${f.slug}`}>
                  <span className="card-pic">
                    <Pic
                      alt=""
                      photo={pic}
                      sizes="(min-width: 900px) 380px, (min-width: 600px) 45vw, 40vw"
                    />
                  </span>
                  <span className="card-text">
                    <span className="when">{formatRange(f.start, f.end)}</span>
                    <h2>{f.menu}</h2>
                    <span className="where">{f.place}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
