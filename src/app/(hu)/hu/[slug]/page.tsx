import { PageView } from '@/components/PageView'
import { getPages } from '@/data'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => getPages('hu').filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Args) => pageMeta('hu', (await params).slug)
export default async function Page({ params }: Args) {
  return <PageView lang="hu" slug={(await params).slug} />
}
