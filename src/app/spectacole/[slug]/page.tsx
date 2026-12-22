import { ShowDates } from '@/components/Next'
import { Ext, Missing, Photo } from '@/components/Parts'
import { ShowCard } from '@/components/ShowCard'
import { getProgramme, getShows } from '@/site/data'
import { page } from '@/site/meta'
import { CATEGORIES, durationOf, placeOf, toCard } from '@/site/show'
import { buildTime } from '@/site/time'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = async () => (await getShows()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => {
  const { slug } = await params
  return (await getShows()).find((s) => s.slug === slug)!
}
export async function generateMetadata(props: Props) {
  const s = await find(props)
  const facts = [s.subtitle, s.age && `vârsta ${s.age}`, durationOf(s), placeOf(s)].filter(Boolean).join(', ')
  return page(s.title, `${s.title}, spectacol la Teatrul Luceafărul Iași${facts ? `: ${facts}` : ''}.`, s.photo.url)
}

export default async function Page(props: Props) {
  const shows = await getShows()
  const { slug } = await props.params
  const at = shows.findIndex((x) => x.slug === slug)
  const s = shows[at]!
  const dates = (await getProgramme()).events.filter((e) => e.show === s.slug)
  const cat = CATEGORIES[s.category]
  const same = shows.filter((x) => x.category === s.category && x !== s)
  // The next three titles of the same kind, going round.
  const after = [...same.filter((x) => shows.indexOf(x) > at), ...same].slice(0, 3)
  const cast = s.credits.find(([k]) => k === 'Distribuția')
  const makers = s.credits.filter((c) => c !== cast)
  return (
    <>
      <div className="wrap show">
        <div className="show-main">
          <p className="up"><a href={cat.path ?? '/repertoriu'}>‹ {cat.path ? cat.title : 'Repertoriu'}</a></p>
          <h1>{s.title}</h1>
          {s.subtitle && <p className="lead">{s.subtitle}</p>}
          <Photo photo={s.photo} eager className="show-photo" />
          {s.note && <p className="award">{s.note}</p>}
          <div className="prose">
            {s.body.length
              ? s.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)
              : <p><Missing>o scurtă descriere a spectacolului</Missing></p>}
          </div>
        </div>
        <aside className="show-side">
          <dl className="facts">
            <div><dt>Vârsta</dt><dd>{s.age ?? <Missing>vârsta recomandată</Missing>}</dd></div>
            <div><dt>Durata</dt><dd>{durationOf(s) ?? <Missing>durata</Missing>}</dd></div>
            <div><dt>Unde</dt><dd>{s.hall ?? (s.category === 'tineret' ? dates[0]?.hall : placeOf(s)) ?? <Missing>sala</Missing>}</dd></div>
          </dl>
          <h2>Când se joacă</h2>
          <ShowDates dates={dates} built={buildTime()} />
          {makers.length > 0 && (
            <>
              <h2>Echipa artistică</h2>
              <dl className="credits">{makers.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </>
          )}
          {cast && <><h2>Distribuția</h2><p>{cast[1]}</p></>}
          <p className="source"><Ext href={s.source}>Pagina spectacolului pe site-ul oficial</Ext></p>
        </aside>
      </div>
      {s.gallery.length > 0 && (
        <section className="wrap gallery-wrap">
          <h2>Imagini</h2>
          <ul className="gallery">
            {s.gallery.map((g) => (
              <li key={g.url} style={{ '--r': g.width / g.height } as React.CSSProperties}><a href={g.url}><Photo photo={g} /></a></li>
            ))}
          </ul>
        </section>
      )}
      <section className="tint">
        <div className="wrap section">
          <h2>Alte spectacole</h2>
          <div className="cards three">{after.map((x) => <ShowCard key={x.slug} card={toCard(x)} />)}</div>
        </div>
      </section>
    </>
  )
}
