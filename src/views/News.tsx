import { newsItems, type News as Item } from '@content/news'
import { pressAll, pressItems } from '@content/info'
import { shows } from '@content/shows'
import { Card, Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { longDate } from '@/site/dates'
import { href, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

export const NewsCard = ({ item, lang, as }: { item: Item; lang: Lang; as?: 'h2' | 'h3' }) => (
  <Card
    as={as}
    to={href('news', lang, item.slug)}
    title={item.title[lang]}
    meta={longDate(lang, item.date)}
    image={item.photo
      ? <Photo name={item.photo} lang={lang} decorative />
      : item.image && <img className={item.image.fit === 'contain' ? 'whole' : 'top'} src={item.image.src} width={item.image.width} height={item.image.height} alt="" loading="lazy" />}
  >
    {!item.photo && !item.image && <p>{item.body[lang][0]}</p>}
  </Card>
)

export function News({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Noutăți' : 'Hírek'} lead={ro ? 'Premiere, turnee, premii și festivaluri.' : 'Bemutatók, turnék, díjak és fesztiválok.'} />
      <div className="wrap section">
        <ul className="cards">{newsItems.map((n) => <NewsCard key={n.slug} item={n} lang={lang} as="h2" />)}</ul>
        <p className="after"><Ext to="https://www.marosme.ro/index.php?pg=2&" lang={lang}>{ro ? 'Știri mai vechi, în maghiară' : 'Korábbi hírek a hivatalos oldalon'}</Ext></p>
      </div>
    </>
  )
}

export function NewsPage({ lang, item }: { lang: Lang; item: Item }) {
  const ro = lang === 'ro'
  const show = shows.find((s) => s.slug === item.show)
  const i = newsItems.indexOf(item)
  const others = [...newsItems.slice(i + 1), ...newsItems.slice(0, i)].slice(0, 3)
  return (
    <>
      <PageHead lang={lang} trail="news" title={item.title[lang]} lead={<p>{longDate(lang, item.date)}</p>} />
      <div className={`wrap section ${item.image || item.photo ? 'article' : ''}`}>
        <div className="text">
          {item.body[lang].map((p) => <p key={p}>{p}</p>)}
          {item.programme?.map((d) => <section key={d.day.ro} className="day"><h2>{d.day[lang]}</h2><ul>{d.items.map((x) => <li key={x.ro}>{x[lang]}</li>)}</ul></section>)}
          <p className="actions">
            {show && <a className="btn" href={href('shows', lang, show.slug)}>{ro ? 'Despre spectacol' : 'Az előadásról'}</a>}
            <Ext to={item.source} lang={lang} className={show ? undefined : 'btn btn-second'}>{item.source.endsWith('.pdf') ? (ro ? 'Raportul de activitate 2025' : 'Tevékenységi jelentés, 2025') : (ro ? 'Știrea originală, în maghiară' : 'A hivatalos oldalon')}</Ext>
          </p>
        </div>
        {item.photo && <Photo name={item.photo} lang={lang} eager />}
        {item.image && <img src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt[lang]} />}
      </div>
      <section className="tint">
        <div className="wrap">
          <h2>{ro ? 'Alte noutăți' : 'További hírek'}</h2>
          <ul className="cards">{others.map((n) => <NewsCard key={n.slug} item={n} lang={lang} />)}</ul>
        </div>
      </section>
    </>
  )
}

/** Dated rows that lead to other websites: press articles and videos. */
export const LinkRows = ({ lang, rows }: { lang: Lang; rows: { date: string; title: string; ro?: string; note?: string; url: string }[] }) => (
  <ul className="rows">
    {rows.map((r) => (
      <li key={r.url}>
        <span className="date">{longDate(lang, r.date)}</span>
        <span>
          <strong><Ext to={r.url} lang={lang} hl={lang === 'ro' ? 'hu' : undefined}>{r.title}</Ext></strong>
          {lang === 'ro' && r.ro && <span className="row-place">{r.ro}</span>}
        </span>
        <span className="row-section">{r.note}</span>
      </li>
    ))}
  </ul>
)

export function Press({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={t(lang).nav.press} lead={ro ? 'Articole din presa de limbă maghiară, adunate pe site-ul secției maghiare.' : 'Cikkek az együttesről, a hivatalos oldal sajtógyűjteményéből.'} />
      <div className="wrap section">
        <LinkRows lang={lang} rows={pressItems.map((p) => ({ ...p, note: p.outlet }))} />
        <p className="after"><Ext to={pressAll} lang={lang}>{ro ? 'Toate articolele' : 'Minden cikk'}</Ext></p>
      </div>
    </>
  )
}
