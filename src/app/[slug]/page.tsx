import { Article } from '@/components/Article'
import { getArticles } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getArticles()).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => pageMeta((await params).slug)

export default async function Page({ params }: Props) {
  const { slug } = await params
  const all = await getArticles()
  const i = all.findIndex((a) => a.slug === slug)
  return <Article a={all[i]!} prev={all[i - 1]} next={all[i + 1]} />
}
