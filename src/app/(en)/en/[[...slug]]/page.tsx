import { metadataFor, RenderPage, slugsOf } from '@/components/RenderPage'

type Args = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await slugsOf('en')).map((s) => ({ slug: s ? s.split('/') : [] }))

export default async function Page({ params }: Args) {
  return <RenderPage lang="en" slug={(await params).slug} />
}

export const generateMetadata = async ({ params }: Args) => metadataFor('en', (await params).slug)
