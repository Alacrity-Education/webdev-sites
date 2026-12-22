import type { Metadata } from 'next'

import { PHONE, PHONE2, official } from '@content/company'
import { boarding, NOTES, routes } from '@content/routes'
import { Booking, PageHead, Source, Tel, TimesGap } from '@/components/Bits'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => routes.map(({ slug }) => ({ slug }))
const get = async ({ params }: Props) => {
  const { slug } = await params
  return routes.find((r) => r.slug === slug)!
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const r = await get(props)
  return { title: `${r.name}: opriri și plecare`, description: `Opririle traseului ${r.name}, prin ${r.via}, locurile de plecare și telefoanele Obadă Trans pentru ore și rezervări.` }
}

export default async function Page(props: Props) {
  const r = await get(props)
  const [out, back] = r.directions as [typeof r.directions[0], typeof r.directions[0]]
  const n = out.stops.length
  const same = back.stops.length === n
  return (
    <>
      <PageHead title={r.name} lead={`Prin ${r.via}.`} trail={{ label: 'Toate traseele', href: '/trasee' }} />
      <div className="wrap section two">
        <section>
          <h2>Plecare</h2>
          <dl className="facts">
            {[out, back].map((d) => {
              const p = boarding(d.stops[0]!)
              return <div key={d.from}><dt>Din {d.from}</dt><dd>{p.text}{p.dated && <small> ({p.dated})</small>}</dd></div>
            })}
            <div><dt>Ora</dt><dd>nu este publicată; sunați la <Tel n={PHONE} /> sau <Tel n={PHONE2} /></dd></div>
          </dl>
          <TimesGap />
        </section>
        <section>
          <h2>Rezervări</h2>
          <Booking />
        </section>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>{n} {n < 20 ? 'opriri' : 'de opriri'}, de la {out.from} la {out.to}</h2>
          <ol className={n < 6 ? 'line line-short' : 'line'}>
            {out.stops.map((s, i) => (
              <li key={i} data-main={(r.main.includes(s.town) && out.stops.findIndex((x) => x.town === s.town) === i) || i === n - 1 || undefined}>
                {s.town}{s.place && <small> {s.place}</small>}
              </li>
            ))}
          </ol>
          <p>{same ? `La întors, de la ${back.from} la ${back.to}, lista cuprinde aceleași opriri, în ordine inversă.` : `La întors, de la ${back.from} la ${back.to}, sunt trecute ${back.stops.length} de opriri, în ordine inversă.`}</p>
          {NOTES[r.slug] && <ul className="notes">{NOTES[r.slug]!.map((t) => <li key={t}>{t}</li>)}</ul>}
          <Source url={official.routes} />
          <p className="small">Numele opririlor sunt scrise aici cu diacritice.</p>
        </div>
      </section>
    </>
  )
}
