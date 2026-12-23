import { metadataFor, RenderPage, slugsOf } from '@/components/RenderPage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await slugsOf('ro')).filter(Boolean).map((s) => ({ slug: s.split('/') }))

export default async function Page({ params }: Args) {
  return <RenderPage lang="ro" slug={(await params).slug} />
}

export const generateMetadata = async ({ params }: Args) => metadataFor('ro', (await params).slug)
