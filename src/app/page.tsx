import { BoxOffice, NextShow, Upcoming } from '@/components/Next'
import { NewsCard, Photo, Star } from '@/components/Parts'
import { getNews, getProgramme, getShows, type Category } from '@/site/data'
import { FULL_NAME } from '@/site/links'
import { page } from '@/site/meta'
import { CATEGORIES, toRows } from '@/site/show'
import { buildTime } from '@/site/time'

export const metadata = page('Spectacole pentru copii și tineret', `${FULL_NAME}: programul spectacolelor, repertoriul, bilete și Festivalul Internațional de Teatru pentru Publicul Tânăr.`)

const DOORS: [Category, string, string][] = [
  ['sala-mare', 'taramul-fermecat', 'Povești cu decoruri mari, muzică și dans'],
  ['sala-mica', 'degetica', 'Păpuși și marionete, aproape de public'],
  ['tineret', 'orasul', 'Teatru pentru liceeni și adulți tineri'],
]

export default async function Home() {
  const [shows, programme, news] = await Promise.all([getShows(), getProgramme(), getNews()])
  const rows = toRows(programme.events, shows)
  const built = buildTime()
  const festival = news.find((n) => n.slug === 'incheierea-fitpti-2026')!
  const latest = news.filter((n) => n !== festival).slice(0, 3)
  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>Teatrul pentru Copii și Tineret „Luceafărul” Iași</h1>
          <NextShow rows={rows} built={built} />
        </div>
        <img
          className="hero-photo"
          src="/images/teatrul-fatada-1100.webp"
          srcSet="/images/teatrul-fatada-720.webp 720w, /images/teatrul-fatada-1100.webp 1100w, /images/teatrul-fatada-1524.webp 1524w"
          sizes="(min-width: 1024px) 75vw, 130vw"
          width={1524}
          height={855}
          alt="Fațada teatrului, cu scările și fântâna arteziană din față"
          fetchPriority="high"
        />
      </div>

      <section className="wrap section">
        <div className="section-head">
          <h2>Urmează pe scenă</h2>
          <a href="/program">Tot programul</a>
        </div>
        <Upcoming rows={rows} built={built} skip={1} count={5} />
        <div className="ticket-line">
          <BoxOffice built={built} />
          <p>Adulți 48 lei, școlari 12 lei. <a href="/bilete">Cum cumpărați bilete</a></p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <div className="section-head">
            <h2>Repertoriu</h2>
            <a href="/repertoriu">Toate cele {shows.length} de spectacole</a>
          </div>
          <div className="cards three">
            {DOORS.map(([c, slug, text]) => (
              <article key={c} className="card">
                <div className="card-photo"><Photo photo={shows.find((s) => s.slug === slug)!.photo} alt="" /></div>
                <div className="card-text">
                  <h3><a href={CATEGORIES[c].path!}>{CATEGORIES[c].title}</a></h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Noutăți</h2>
          <a href="/noutati">Toate noutățile</a>
        </div>
        <div className="cards three">{latest.map((n) => <NewsCard key={n.id} news={n} />)}</div>
      </section>

      <section className="festival">
        <div className="wrap festival-row">
          <div>
            <h2><Star /> FITPTI</h2>
            <p className="lead">Festivalul Internațional de Teatru pentru Publicul Tânăr Iași</p>
            <p>
              Ediția a XIX-a, „Societatea spectacolului”, a avut loc între 1 și 8 octombrie 2026: peste 100 de evenimente,
              peste 1000 de invitați și peste 38.000 de spectatori. Ediția 2027 va fi a 20-a.
            </p>
            <p className="actions">
              <a className="btn" href="/fitpti">Despre festival</a>
              <a className="btn btn-line" href="/fitpti/2026">FITPTI 2026</a>
            </p>
          </div>
          <Photo photo={festival.photo} />
        </div>
      </section>
    </>
  )
}
