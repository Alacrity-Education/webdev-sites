import { texts } from '@/data/site'
import { Home } from '@/components/Home'
import { pageMetadata } from '@/utilities/siteMetadata'

export default function Page() {
  return <Home lang="en" />
}
export const metadata = pageMetadata('home', 'en', texts.meta.home.title.en, texts.meta.home.description.en)
