import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function Front() {
  return <RenderPage page={(await getPage('en'))!} />
}

export const generateMetadata = async () => pageMetadata((await getPage('en'))!)
