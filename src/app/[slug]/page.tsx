import { Blocks } from '@/components/Blocks'
import { getPage, pages } from '@/data'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => pages.filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Args) => pageMeta((await params).slug)
export default async function Page({ params }: Args) {
  return <Blocks layout={getPage((await params).slug)!.layout} />
}
