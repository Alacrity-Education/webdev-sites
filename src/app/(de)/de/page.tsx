import { Home } from '@/components/Home'
import { pageMetadata } from '@/lib/metadata'

export const generateMetadata = () => pageMetadata('home', 'de')

export default function Page() {
  return <Home lang="de" />
}
