import type { Metadata } from 'next'

import { NEWS_ARCHIVE, official } from '@content/company'
import { news } from '@content/news'
import { OfferBand, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Noutăți',
  description: 'Articolele publicate de Paul Trans între ianuarie 2016 și aprilie 2019, pe ani, cu trimitere la serviciul despre care vorbesc.',
}

const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
const day = (d: string) => { const [, m, n] = d.split('-').map(Number); return `${n} ${MONTHS[m - 1]}` }
const years = [...new Set(news.map((n) => n.date.slice(0, 4)))]

export default function Page() {
  return (
    <>
      <PageHead title="Noutăți, 2016–2019" lead="Pentru termene, tarife și program de acum, sunați sau cereți ofertă." />
      <div className="wrap section news">
        {years.map((y) => (
          <section key={y} id={`an-${y}`}>
            <h2>{y}</h2>
            <ul>
              {news.filter((n) => n.date.startsWith(y)).map((n) => (
                <li key={n.path}>
                  <time dateTime={n.date}>{day(n.date)}</time>
                  <span><a href={official(n.path)}>{n.title}<span aria-hidden="true"> ↗</span><span className="sr"> (pe paul-trans.ro)</span></a>
                    {n.here && <a className="here" href={n.here}>Vezi serviciul<span className="sr">: {n.title}</span></a>}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p><a href={NEWS_ARCHIVE}>Toate articolele, pe paul-trans.ro ↗</a></p>
      </div>
      <OfferBand />
    </>
  )
}
