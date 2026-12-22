import { Home } from '@/components/Home'
import { pageMetadata } from '@/lib/metadata'

export const generateMetadata = () => pageMetadata('home', 'ro')

export default function Page() {
  return <Home lang="ro" />
}
