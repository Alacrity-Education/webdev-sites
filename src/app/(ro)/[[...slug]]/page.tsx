import { pageMetadata, params, SitePage } from '@/components/SitePage'

type Props = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => params('ro')
export const generateMetadata = async ({ params: p }: Props) => pageMetadata('ro', (await p).slug)

export default async function Page({ params: p }: Props) {
  return <SitePage lang="ro" slug={(await p).slug} />
}
