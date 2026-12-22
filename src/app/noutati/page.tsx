import { PageHead, Photo } from '@/components/Parts'
import { Until } from '@/components/Today'
import { getPosts, getProgram } from '@/site/data'
import { formatDate, formatRange } from '@/site/dates'
import { CHECKED, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('noutati')

export default async function News() {
  const [posts, program] = await Promise.all([getPosts(), getProgram()])
  return (
    <>
      <PageHead title="Noutăți" lead="Anunțuri și evenimente de la Castelul Corvinilor." />
      <div className="wrap section stack">
        <Until date={program.special.periods.at(-1)!.to}>
          <section className="announce">
            <h2>Program de sărbători</h2>
            <p>Castelul este închis pe 24 și 25 decembrie 2026 și pe 1 și 2 ianuarie 2027. Între 26 și 31 decembrie se poate vizita.</p>
            <p><a href="/info-vizitatori#sarbatori">Programul pe zile</a></p>
          </section>
        </Until>
        <section>
          <h2>Evenimente</h2>
          <p className="note">La {CHECKED} muzeul nu avea publicat niciun eveniment viitor. Mai jos este ultimul eveniment anunțat.</p>
          {posts.map((p) => (
            <a className="news" href={`/${p.slug}`} key={p.id}>
              <Photo img={p.image} />
              <span className="card-text">
                <span className="when">{formatRange(p.start, p.end)}, eveniment încheiat</span>
                <span className="card-title">{p.title}</span>
                <span>{p.lead}</span>
                <span className="note">Publicat la {formatDate(p.date)}</span>
              </span>
            </a>
          ))}
        </section>
      </div>
    </>
  )
}
