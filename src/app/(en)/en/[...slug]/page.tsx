import { metadataFor, PageBySlug, slugsOf } from '@/components/PageBySlug'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => slugsOf('en')

export default async function Page({ params }: Args) {
  return <PageBySlug slug={['en', ...(await params).slug].join('/')} />
}
export const generateMetadata = async ({ params }: Args) => metadataFor(['en', ...(await params).slug].join('/'))
