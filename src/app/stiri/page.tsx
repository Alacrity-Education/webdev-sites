import { Ext, Go, PageHead } from '@/site/components/ui'
import { news } from '@/site/content'
import { CHECKED, NEWS_SITE } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/stiri',
  'Știri & Anunțuri',
  'Știrile și anunțurile Fundației de Dezvoltare Locală „Speranța” din Târgu Neamț.',
)

export default async function Page() {
  const items = await news()
  return (
    <>
      <PageHead title="Știri & Anunțuri" />
      <section className="wrap band">
        <ul className="news long">
          {items.map((n) => (
            <li key={n.slug}>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <div>
                <h2>{n.title}</h2>
                <p>{n.text}</p>
                <p>
                  <Go href={n.href}>{n.label}</Go>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="notice">
          Nu am găsit evenimente viitoare anunțate la {CHECKED}. Știrile mai vechi sunt în{' '}
          <Ext href={NEWS_SITE}>arhiva fundației</Ext>.
        </p>
      </section>
    </>
  )
}
