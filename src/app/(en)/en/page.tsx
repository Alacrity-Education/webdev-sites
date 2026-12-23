import { PageView } from '@/components/PageView'
import { pageMeta } from '@/lib/meta'

export default function Home() {
  return <PageView lang="en" slug="home" />
}
export const generateMetadata = () => pageMeta('en', 'home')
