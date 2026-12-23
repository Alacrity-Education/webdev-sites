import type { Metadata } from 'next'

import { EMAIL_ROUTES } from '@content/company'
import { routes } from '@content/routes'
import { Gap, Mail, PageHead, Tel } from '@/components/Bits'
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
  return { title: `${r.name}: orar`, description: `Orarul cursei ${r.name}, cu orele pentru fiecare localitate și telefonul la care le confirmați.` }
}

export default async function Page(props: Props) {
  const r = await get(props)
  const whole = !!r.days.s
  return (
    <>
      <PageHead
        title={r.name}
        lead={r.school ? 'Luni–vineri. Circulă în timpul școlii.' : whole ? 'Orar pentru toate zilele săptămânii.' : 'Orar pentru luni–vineri.'}
        trail={{ label: 'Program transport', href: '/program-transport' }}
      />
      <div className="wrap section">
        <div className="confirm">
          <p>Orar din {r.year}. <strong>Confirmați ora de plecare înainte de drum.</strong></p>
          <p className="confirm-tel">{r.phones.map((n) => <Tel key={n} n={n} className="big" />)}</p>
        </div>
        <Timetables route={r} />
        {r.notes.length > 0 && <ul className="notes">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
        <p className="small after-times">E-mail: <Mail to={EMAIL_ROUTES} />. <a href={r.source}>Orarul pe exclusiv-lv.ro</a></p>
        <Gap>Prețul biletului, stațiile și durata drumului.</Gap>
      </div>
      <nav className="tint" aria-labelledby="alte">
        <div className="wrap section">
          <h2 id="alte">Celelalte rute</h2>
          <ul className="others">
            {routes.filter((x) => x !== r).map((x) => <li key={x.slug}><a href={`/program-transport/${x.slug}`}>{x.name}</a></li>)}
          </ul>
        </div>
      </nav>
    </>
  )
}
