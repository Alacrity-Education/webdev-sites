import { Ext, NewsCard, PageHead } from '@/components/Parts'
import { getFestival, getNews } from '@/site/data'
import { page } from '@/site/meta'

export const metadata = page('FITPTI 2026', 'Programul ediției a XIX-a a Festivalului Internațional de Teatru pentru Publicul Tânăr Iași, 1–8 octombrie 2026.')

// The title of a performance is the line in capitals.
const isTitle = (l: string) => l === l.toUpperCase() || /^[A-ZĂÂÎȘȚ…„”“!?,. ()&]{6,}/.test(l)

export default async function Page() {
  const [{ programme, editions }, news] = await Promise.all([getFestival(), getNews()])
  const about = news.filter((n) => /fitpti/.test(n.slug)).slice(0, 3)
  return (
    <>
      <PageHead title="FITPTI 2026" lead="Ediția a XIX-a, „Societatea spectacolului”, 1–8 octombrie 2026, cu un prolog pe 20 și 27 septembrie. Ediție încheiată." up={{ href: '/fitpti', label: 'FITPTI' }} />
      <div className="wrap section">
        <dl className="numbers">
          <div><dt>de evenimente</dt><dd>peste 100</dd></div>
          <div><dt>de invitați</dt><dd>peste 1000</dd></div>
          <div><dt>de spectatori</dt><dd>peste 38.000</dd></div>
          <div><dt>companii străine, prima dată în România</dt><dd>18</dd></div>
        </dl>
        <h2>Programul pe zile</h2>
        {programme.map((d) => (
          <details key={d.day} className="day" name="zi">
            <summary>{d.day}<small>{d.items.length} evenimente</small></summary>
            <ul>
              {d.items.map((i, n) => (
                <li key={n}>
                  <b>{i.time}</b>
                  <div>
                    <span className="day-place">{i.place}</span>
                    {i.lines.map((l, k) => (isTitle(l) ? <strong key={k}>{l}</strong> : <span key={k}>{l}</span>))}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <p className="after"><Ext href={editions[0]!.url!}>Pagina ediției pe site-ul oficial</Ext></p>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Despre ediția 2026</h2>
          <div className="cards three">{about.map((n) => <NewsCard key={n.id} news={n} />)}</div>
        </div>
      </section>
    </>
  )
}
