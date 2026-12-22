import type { Metadata } from 'next'

import { NOTES, routes } from '@content/routes'
import { Booking, DaysGap, PageHead, ReadOn } from '@/components/Bits'
import { Timetables } from '@/components/Timetable'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => routes.map(({ slug }) => ({ slug }))
const get = async ({ params }: Props) => {
  const { slug } = await params
  return routes.find((r) => r.slug === slug)!
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const r = await get(props)
  return { title: `${r.name}: orar`, description: `Orarul cursei ${r.name}, cu stațiile și orele publicate de Romdantrans, și cum se fac rezervările.` }
}

const count = (n: number) => (n === 1 ? 'o cursă' : `${n} curse`)

export default async function Page(props: Props) {
  const r = await get(props)
  const [a, b] = r.directions.map((d) => count(d.stops[0]!.times.length))
  const lead = r.slug === 'barlad-vaslui'
    ? `${a} în fiecare sens.`
    : b ? `Dus: ${a}. Întors: ${b}.` : `Dus: ${a}. Întoarcerea nu este publicată.`
  const notes = [
    ...(NOTES[r.slug] ?? []),
    ...(r.directions.some((d) => d.stops.some((s) => s.place === 'ram.')) ? ['ram. = ramificație.'] : []),
  ]
  return (
    <>
      <PageHead title={r.name} lead={lead} trail={{ label: 'Toate cursele', href: '/curse' }}>
        {b && r.directions[0]!.stops.length > 1 && <p className="jump"><a href="#dus">Dus</a> <a href="#intors">Întors</a></p>}
      </PageHead>
      <div className="wrap section">
        <Timetables route={r} />
        {notes.length > 0 && <ul className="notes">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
        <ReadOn source={r.source} />
        <DaysGap />
      </div>
      <section className="band">
        <div className="wrap section prose">
          <h2>Rezervări</h2>
          <Booking />
        </div>
      </section>
    </>
  )
}
