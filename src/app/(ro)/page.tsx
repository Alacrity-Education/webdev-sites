import type { Metadata } from 'next'
import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Page() {
  return <RenderPage page={(await getPage('home'))!} />
}

export const generateMetadata = async (): Promise<Metadata> => pageMetadata((await getPage('home'))!)
