import { notFound } from 'next/navigation'

import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Props = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') }))

const load = async ({ params }: Props) => (await getPage((await params).slug.join('/'))) ?? notFound()

export const generateMetadata = async (props: Props) => pageMetadata(await load(props))

export default async function InnerPage(props: Props) {
  return <RenderPage page={await load(props)} />
}
