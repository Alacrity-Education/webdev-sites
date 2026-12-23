import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Home() {
  return <RenderPage page={(await getPage('de', 'home'))!} />
}

export const generateMetadata = async () => pageMetadata((await getPage('de', 'home'))!)
