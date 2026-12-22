import { Card, Ext, Photo } from '@/components/Parts'
import { Today, Until } from '@/components/Today'
import { getGallery, getHome, getPosts, getProgram } from '@/site/data'
import { formatRange } from '@/site/dates'
import { ADDRESS, MAPS, pageMeta, TICKETS } from '@/site/meta'

export const generateMetadata = () => pageMeta('home')

export default async function Home() {
  const [home, program, [post], gallery] = await Promise.all([getHome(), getProgram(), getPosts(), getGallery()])
  return (
    <>
      <section className="hero">
        <Photo img={home.hero} eager />
        <div className="wrap hero-text">
          <h1>{home.title}</h1>
          <p>Muzeul Castelul Corvinilor, Hunedoara</p>
        </div>
      </section>

      <section className="visit" aria-label="Pe scurt pentru vizitatori">
        <dl className="wrap facts">
          <div>
            <dt>Program</dt>
            <dd><Today program={program} /></dd>
            <dd><a href="/info-vizitatori">Tot programul</a></dd>
          </div>
          <div>
            <dt>Bilet întreg, {program.year}</dt>
            <dd><span className="fact-big">{program.adult}&nbsp;lei</span></dd>
            <dd><a href="/info-vizitatori#tarife">Reduceri și grupuri</a></dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>{ADDRESS.split(', ').map((x) => <span key={x}>{x}</span>)}</dd>
            <dd><Ext href={MAPS}>Harta</Ext></dd>
          </div>
          <div className="facts-action">
            <Ext className="btn" href={TICKETS}>Cumpără bilete online</Ext>
          </div>
        </dl>
      </section>

      <Until date={program.special.periods.at(-1)!.to}>
        <p className="wrap notice">
          <strong>De sărbători:</strong> castelul este închis pe 24 și 25 decembrie 2026 și pe 1 și 2 ianuarie 2027.{' '}
          <a href="/info-vizitatori#sarbatori">Programul pe zile</a>
        </p>
      </Until>

      <section className="wrap section split">
        <div>
          <h2>{home.welcome.title}</h2>
          {home.welcome.body.map((p, i) => <p key={p} className={i ? undefined : 'lead'}>{p}</p>)}
        </div>
        <Photo img={home.welcome.image} />
      </section>

      <section className="wrap section">
        <h2>Povestea castelului</h2>
        <div className="cards cards-3">{home.teasers.map((t) => <Card key={t.href} {...t} drawing />)}</div>
      </section>

      <section className="band section">
        <div className="wrap">
          <h2>Turul castelului</h2>
          <div className="cards cards-6">{home.tour.map((t) => <Card key={t.href} {...t} />)}</div>
          <p className="actions"><a className="btn btn-line" href="/turul-castelului">Tot turul</a></p>
        </div>
      </section>

      {post && (
        <section className="wrap section">
          <h2>Ultimul eveniment</h2>
          <a className="news" href={`/${post.slug}`}>
            <Photo img={post.image} />
            <span className="card-text">
              <span className="when">{formatRange(post.start, post.end)}, eveniment încheiat</span>
              <span className="card-title">{post.title}</span>
              <span>{post.lead}</span>
            </span>
          </a>
        </section>
      )}

      <section className="wrap section">
        <h2>Fotografii</h2>
        <div className="strip">{gallery.photos.slice(0, 4).map((p) => <Photo key={p.id} img={p} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/media">Toate fotografiile</a></p>
      </section>
    </>
  )
}
