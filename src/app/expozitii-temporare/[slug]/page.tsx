import { Ext, Missing, PageHead } from '@/components/Parts'
import { getTemporary, type OldShow } from '@/site/data'
import { meta } from '@/site/meta'

const PAGES = {
  'la-sediu': { key: 'home', title: 'Expoziții temporare la sediu', label: 'La sediu', lead: 'Expozițiile găzduite de muzeu, din 1978 până astăzi.' },
  'in-romania': { key: 'ro', title: 'Expoziții în România', label: 'În România', lead: 'Unde au ajuns florile de mină în țară, din 1974 încoace.' },
  'in-strainatate': { key: 'abroad', title: 'Expoziții în străinătate', label: 'În străinătate', lead: 'De la Viena, în 1982, la Paris, Monaco și Bruxelles.' },
} as const
type Slug = keyof typeof PAGES
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(PAGES).map((slug) => ({ slug }))
type Props = { params: Promise<{ slug: string }> }
export const generateMetadata = async ({ params }: Props) => {
  const p = PAGES[(await params).slug as Slug]
  return meta(p.title, p.lead)
}

const Shows = ({ list }: { list: OldShow[] }) => {
  const years: [string, OldShow[]][] = []
  for (const s of [...list].reverse()) {
    const last = years.at(-1)
    if (last && last[0] === s.year) last[1].push(s)
    else years.push([s.year, [s]])
  }
  return (
    <ol className="years shows">
      {years.map(([y, l], n) => (
        <li key={y + n}>
          <span className="year">{y || <small>an nepublicat</small>}</span>
          <ul>{l.map((s) => <li key={s.title + s.place}><strong>{s.title}</strong>{s.place && <span>{s.place[0]!.toUpperCase() + s.place.slice(1)}</span>}{s.when && <span className="muted">{s.when}</span>}</li>)}</ul>
        </li>
      ))}
    </ol>
  )
}

export default async function Page({ params }: Props) {
  const slug = (await params).slug as Slug
  const p = PAGES[slug]
  const t = await getTemporary()
  return (
    <>
      <PageHead title={p.title} lead={p.lead}>
        <ul className="jump">
          {(Object.keys(PAGES) as Slug[]).map((s) => <li key={s}><a href={`/expozitii-temporare/${s}`} aria-current={s === slug ? 'page' : undefined}>{PAGES[s].label}</a></li>)}
        </ul>
      </PageHead>
      {slug === 'la-sediu' && (
        <section className="section wrap">
          <h2>Deschise în octombrie 2026</h2>
          <p>Muzeul le-a numit pe toate patru într-un anunț din 28 octombrie 2026. Sunați înainte de vizită, ca să aflați care sunt încă deschise.</p>
          <div className="shows-now">
            {t.current.map((s) => (
              <article key={s.title}>
                <h3><Ext href={s.url}>{s.title}</Ext></h3>
                <p className="muted">{s.when}</p>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <Missing>Până când rămâne deschisă fiecare expoziție. Singura dată publicată, 10 august 2026 pentru fluturi, a trecut, iar expoziția era deschisă și în octombrie.</Missing>
        </section>
      )}
      <section className={slug === 'la-sediu' ? 'section band' : 'section'}>
        <div className="wrap">
          <h2>{slug === 'la-sediu' ? 'Expoziții din 1978 până în 2016' : `${t[p.key].length} de expoziții, până în 2015`}</h2>
          <Shows list={t[p.key]} />
          <p className="muted source">Sursa: <Ext href={t.source[p.key]}>lista oficială</Ext>, care se oprește aici. Expozițiile de după {slug === 'la-sediu' ? '2016' : '2015'} apar în anunțurile muzeului.</p>
        </div>
      </section>
    </>
  )
}
