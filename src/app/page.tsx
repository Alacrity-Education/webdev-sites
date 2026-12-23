import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Home() {
  const page = await getPage('home')
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async (): Promise<Metadata> => pageMetadata((await getPage('home'))!)
