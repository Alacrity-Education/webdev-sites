import React from 'react'
import { NewsCard, NewsRows, PageHead } from '@/site/components/ui'
import { news } from '@/site/content'
import { CHECKED, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'
import { Ext } from '@/site/components/ui'

export const metadata = pageMeta('/stiri', 'Noutăți', 'Cele mai noi articole ACDB: animale eliberate, proiecte și recomandări.')

export default async function Page() {
  const all = (await news()).filter((n) => ['noutati', 'centru', 'anunturi'].includes(n.cat) && n.date >= '2026')
  const top = all.filter((n) => n.photo).slice(0, 6)
  return (
    <>
      <PageHead lead="Titlurile duc la articolele complete de pe site-⁠ul oficial." title="Noutăți">
        <p className="more">
          <a href="/stiri/centru-reabilitare">De la Centrul de Reabilitare</a>
          <a href="/stiri/recomandari">Recomandări</a>
          <a href="/stiri/rapoarte-anuale">Rapoarte anuale</a>
        </p>
      </PageHead>
      <div className="band">
        <div className="wrap">
          <h2 className="vh">Cele mai noi</h2>
          <ul className="cards three">
            {top.map((n) => (
              <NewsCard key={n.path} n={n} />
            ))}
          </ul>
          <section className="after">
            <h2>Alte noutăți din 2026</h2>
            <NewsRows items={all.filter((n) => !top.includes(n))} />
          </section>
          <p className="more">
            <Ext href={`${OFFICIAL}/stiri`}>Arhiva completă</Ext>
          </p>
          <p className="notice">La {CHECKED.ro}, ACDB nu anunțase niciun eveniment viitor.</p>
        </div>
      </div>
    </>
  )
}
