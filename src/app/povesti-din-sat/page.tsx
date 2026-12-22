import { ArticleRow, PageHead } from '@/components/Parts'
import { getArticles } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('povesti-din-sat')

export default async function Page() {
  const list = await getArticles('povesti')
  return (
    <>
      <PageHead title="Povești din sat" lead="Case, obiceiuri și sărbători din satele maramureșene, scrise de echipa muzeului. Articolele se deschid pe site-ul oficial." />
      <section className="section wrap">
        <div className="rows">{list.map((a) => <ArticleRow key={a.id} a={a} />)}</div>
      </section>
    </>
  )
}
