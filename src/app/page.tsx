import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export const generateMetadata = async () => pageMetadata((await getPage('home'))!)

export default async function Home() {
  return <RenderPage page={(await getPage('home'))!} />
}
