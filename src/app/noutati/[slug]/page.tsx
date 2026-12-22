import { Ext, NewsCard, Photo } from '@/components/Parts'
import { getNews } from '@/site/data'
import { formatDate } from '@/site/dates'
import { page } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = async () => (await getNews()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => {
  const { slug } = await params
  return (await getNews()).find((n) => n.slug === slug)!
}
export async function generateMetadata(props: Props) {
  const n = await find(props)
  const text = n.body[0]!.replace(/<[^>]+>/g, '')
  return page(n.title, `${text.slice(0, 150).replace(/\s\S*$/, '')}…`, n.photo.url)
}

export default async function Page(props: Props) {
  const n = await find(props)
  const others = (await getNews()).filter((x) => x.slug !== n.slug).slice(0, 3)
  return (
    <>
      <article className="wrap article">
        <p className="up"><a href="/noutati/activitate-artistica">‹ Activitate artistică</a></p>
        <h1>{n.title}</h1>
        <p className="lead"><time dateTime={n.date}>{formatDate(n.date)}</time></p>
        <Photo photo={n.photo} eager className="show-photo" />
        {/* Our own files in content/news, with only links and emphasis in them. */}
        <div className="prose">{n.body.map((p) => <p key={p.slice(0, 40)} dangerouslySetInnerHTML={{ __html: p }} />)}</div>
        <p className="source"><Ext href={n.source}>Articolul pe site-ul oficial</Ext></p>
      </article>
      <section className="tint">
        <div className="wrap section">
          <h2>Alte noutăți</h2>
          <div className="cards three">{others.map((x) => <NewsCard key={x.id} news={x} />)}</div>
        </div>
      </section>
    </>
  )
}
