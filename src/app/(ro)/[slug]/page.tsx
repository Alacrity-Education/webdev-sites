import { metadataFor, RenderPage } from '@/components/RenderPage'
import { getPages } from '@/data/site'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.lang === 'ro' && p.slug !== 'home').map((p) => ({ slug: p.slug }))

export default async function Page({ params }: Args) {
  return <RenderPage slug={(await params).slug} />
}

export const generateMetadata = async ({ params }: Args) => metadataFor((await params).slug)
