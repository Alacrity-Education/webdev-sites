import { ArticleRow, Docs, PageHead } from '@/components/Parts'
import { getArticles, getOlderObjects } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('obiecte-cu-poveste')

export default async function Page() {
  const [list, older] = await Promise.all([getArticles('obiecte'), getOlderObjects()])
  return (
    <>
      <PageHead title="Obiecte cu poveste" lead="Piese din patrimoniul muzeului, luate pe rând. Articolele se deschid pe site-ul oficial." />
      <section className="section wrap">
        <div className="rows">{list.map((a) => <ArticleRow key={a.id} a={a} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/publicatii#cataloage">Cataloagele „Obiecte cu poveste”, în PDF</a></p>
      </section>
      <section className="section band">
        <div className="wrap">
          <h2>Articole mai vechi</h2>
          <Docs docs={older} />
        </div>
      </section>
    </>
  )
}
