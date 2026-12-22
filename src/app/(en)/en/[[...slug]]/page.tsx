import { pageMetadata, params, SitePage } from '@/components/SitePage'

type Props = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => params('en')
export const generateMetadata = async ({ params: p }: Props) => pageMetadata('en', (await p).slug)

export default async function Page({ params: p }: Props) {
  return <SitePage lang="en" slug={(await p).slug} />
}
