import { metadataFor, RenderPage } from '@/components/RenderPage'
import { getPages } from '@/data/site'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.slug.startsWith('en/')).map((p) => ({ slug: p.slug.slice(3) }))

export default async function Page({ params }: Args) {
  return <RenderPage slug={`en/${(await params).slug}`} />
}

export const generateMetadata = async ({ params }: Args) => metadataFor(`en/${(await params).slug}`)
