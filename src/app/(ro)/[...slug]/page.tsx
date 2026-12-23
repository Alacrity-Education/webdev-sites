import { addresses, metadataOf, renderAddress } from '@/components/RenderAddress'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await addresses('ro')).filter((s) => s !== 'home').map((s) => ({ slug: s.split('/') }))

export default async function Page({ params }: Args) {
  return renderAddress('ro', (await params).slug.join('/'))
}
export const generateMetadata = async ({ params }: Args) => metadataOf('ro', (await params).slug.join('/'))
