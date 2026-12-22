import { Ext, NewsCard, PageHead } from '@/components/Parts'
import { getNews } from '@/site/data'
import { OFFICIAL } from '@/site/links'
import { page } from '@/site/meta'

export const metadata = page('Activitate artistică', 'Premiere, turnee, festivaluri și proiecte ale Teatrului Luceafărul Iași.')

export default async function Page() {
  return (
    <>
      <PageHead title="Activitate artistică" lead="Premiere, turnee, festivaluri și proiecte." up={{ href: '/noutati', label: 'Noutăți' }} />
      <div className="wrap section">
        <div className="cards three">{(await getNews()).map((n) => <NewsCard key={n.id} news={n} level={2} />)}</div>
        <p className="after"><Ext href={`${OFFICIAL}/category/noutati-teatrul-luceafarul/activitate-artistica/`}>Articolele mai vechi, pe site-ul oficial</Ext></p>
      </div>
    </>
  )
}
