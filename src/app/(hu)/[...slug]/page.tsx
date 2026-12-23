import { PageView } from '@/components/PageView'
import { getRoutes } from '@/data'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string[] }> }
const href = async ({ params }: Args) => `/${(await params).slug.join('/')}`

export const dynamicParams = false
export const generateStaticParams = () =>
  getRoutes('hu')
    .filter((r) => r.page?.key !== 'home')
    .map((r) => ({ slug: r.paths.hu.slice('/'.length).split('/') }))
export const generateMetadata = async (args: Args) => pageMeta('hu', await href(args))
export default async function Page(args: Args) {
  return <PageView lang="hu" href={await href(args)} />
}
