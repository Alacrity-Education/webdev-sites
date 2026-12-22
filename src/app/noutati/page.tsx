import { Ext, LinkList, NewsCard, PageHead } from '@/components/Parts'
import { getAnnouncements, getNews, getPress } from '@/site/data'
import { ARCHIVES } from '@/site/links'
import { page } from '@/site/meta'

export const metadata = page('Noutăți', 'Noutăți de la Teatrul Luceafărul Iași: activitate artistică, anunțuri de interes public și apariții în presă.')

export default async function Page() {
  const [news, ann, press] = await Promise.all([getNews(), getAnnouncements(), getPress()])
  return (
    <>
      <PageHead title="Noutăți" />
      <section className="wrap section">
        <div className="section-head"><h2>Activitate artistică</h2><a href="/noutati/activitate-artistica">Toate articolele</a></div>
        <div className="cards three">{news.slice(0, 6).map((n) => <NewsCard key={n.id} news={n} />)}</div>
      </section>
      <section className="tint">
        <div className="wrap section">
          <div className="section-head"><h2>Anunțuri de interes public</h2><a href="/noutati/anunturi-de-interes-public">Toate anunțurile</a></div>
          <LinkList items={ann.slice(0, 4)} />
        </div>
      </section>
      <section className="wrap section">
        <div className="section-head"><h2>Apariții în presă</h2><a href="/noutati/aparitii-in-presa">Toate aparițiile</a></div>
        <LinkList items={press.slice(0, 4)} />
      </section>
      <section className="wrap section">
        <h2>Arhive pe teme</h2>
        <ul className="plain">{ARCHIVES.map((a) => <li key={a.href}><Ext href={a.href}>{a.label}</Ext></li>)}</ul>
      </section>
    </>
  )
}
