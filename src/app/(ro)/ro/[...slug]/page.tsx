import { PageView } from '@/components/PageView'
import { getRoutes } from '@/data'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string[] }> }
const href = async ({ params }: Args) => `/ro/${(await params).slug.join('/')}`

export const dynamicParams = false
export const generateStaticParams = () =>
  getRoutes('ro')
    .filter((r) => r.page?.key !== 'home')
    .map((r) => ({ slug: r.paths.ro.slice('/ro/'.length).split('/') }))
export const generateMetadata = async (args: Args) => pageMeta('ro', await href(args))
export default async function Page(args: Args) {
  return <PageView lang="ro" href={await href(args)} />
}
