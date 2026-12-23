import { addresses, metadataOf, renderAddress } from '@/components/RenderAddress'

type Args = { params: Promise<{ slug?: string[] }> }

const address = async (params: Args['params']) => ['hu', ...((await params).slug ?? [])].join('/')

export const dynamicParams = false
export const generateStaticParams = async () => (await addresses('hu')).map((s) => ({ slug: s.split('/').slice(1) }))

export default async function Page({ params }: Args) {
  return renderAddress('hu', await address(params))
}
export const generateMetadata = async ({ params }: Args) => metadataOf('hu', await address(params))
