import type { Metadata } from 'next'
import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

export default async function Home() {
  return <RenderPage home page={(await getPage('home'))!} />
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { meta, title } = (await getPage('home'))!
  return metadataFor('/', meta.title ?? title, meta.description)
}
