import { texts } from '@/data/site'
import { Home } from '@/components/Home'
import { pageMetadata } from '@/utilities/siteMetadata'

export default function Page() {
  return <Home lang="ro" />
}
export const metadata = pageMetadata('home', 'ro', texts.meta.home.title.ro, texts.meta.home.description.ro)
