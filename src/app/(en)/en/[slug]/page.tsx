import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await getPages('en')).filter((p) => p.slug !== '/en').map((p) => ({ slug: p.slug.split('/').pop()! }))

const page = async ({ params }: Args) => (await getPage('en', `/en/${(await params).slug}`))!

export default async function Page(args: Args) {
  return <RenderPage page={await page(args)} />
}

export const generateMetadata = async (args: Args) => pageMetadata(await page(args))
