import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

const page = async () => (await getPage('en', '/en'))!

export default async function Home() {
  return <RenderPage page={await page()} />
}

export const generateMetadata = async () => pageMetadata(await page())
