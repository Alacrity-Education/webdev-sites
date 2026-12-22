import { Ext, PageHead, Photo } from '@/components/Parts'
import { getHistory, getPhoto } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('istoric')

export default async function Page() {
  const [history, building] = await Promise.all([getHistory(), getPhoto(2)])
  return (
    <>
      <PageHead title="Istoric" lead="De la o ladă cu eșantioane uitate într-un depozit la un muzeu cu nume propriu." />
      <div className="wrap reading">
        <article>
          <ol className="years">
            {history.items.map((h) => (
              <li key={h.year + h.text}>
                <span className="year">{h.year}</span>
                <p>{h.date && <strong>{h.date}. </strong>}{h.text}</p>
              </li>
            ))}
          </ol>
          <p className="muted source">Sursa: <Ext href={history.source}>Repere istorice</Ext>, completate cu anunțurile muzeului din 2025 și 2026.</p>
        </article>
        <aside>
          <figure><Photo img={building} /><figcaption>{'Clădirea muzeului'}</figcaption></figure>
          <p>Primii 25 de ani ai expoziției, 1989–2014: <Ext href="https://www.muzeuminbm.ro/25-ani-1989-2014/">afișe și pliant</Ext></p>
          <p><a href="/victor-gorduza">Victor Gorduza, fondatorul muzeului</a></p>
        </aside>
      </div>
    </>
  )
}
