import news from '@content/news.json'

import { Card } from '@/components/Card'
import { Ext, PageHead } from '@/components/Parts'
import { longDate } from '@/site/concerts'
import { OFFICIAL, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

export const Announcements = ({ lang, limit, level = 3 }: { lang: Lang; limit?: number; level?: 2 | 3 }) => (
  <ul className="cards">
    {news.announcements.slice(0, limit).map((n) => (
      <Card key={n.date} href={n.url} external={t(lang).external} title={n[lang][0]} meta={longDate(lang, n.date)} level={level}><p>{n[lang][1]}</p></Card>
    ))}
  </ul>
)

export function News({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Noutăți' : 'Latest news'} lead={ro ? 'Anunțurile instituției și articolele publicate de Filarmonică.' : 'Notices and articles published by the Philharmonic. The documents are in Romanian.'} />
      <section className="wrap section">
        <h2>{ro ? 'Anunțuri din 2026' : 'Notices from 2026'}</h2>
        <Announcements lang={lang} />
        <p className="after"><Ext to={`${OFFICIAL}/informatii-publice/`} lang={lang}>{ro ? 'Toate anunțurile, cu documente' : 'All notices, with documents'}</Ext></p>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Din arhiva de articole' : 'From the article archive'}</h2>
        <ul className="lines">
          {news.articles.map((a) => <li key={a.url}><span>{longDate(lang, a.date)}</span><Ext to={a.url} lang={lang}>{a[lang]}</Ext></li>)}
        </ul>
        <p className="after"><Ext to={`${OFFICIAL}/articole/`} lang={lang}>{ro ? 'Toate articolele' : 'All articles'}</Ext></p>
      </section>
    </>
  )
}
