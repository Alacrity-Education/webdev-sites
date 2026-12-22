import { Home } from '@/components/Home'
import { pageMetadata } from '@/lib/metadata'

export const generateMetadata = () => pageMetadata('home', 'en')

export default function Page() {
  return <Home lang="en" />
}
