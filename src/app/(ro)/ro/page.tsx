import { PageView } from '@/components/PageView'
import { pageMeta } from '@/lib/meta'

export default function Home() {
  return <PageView lang="ro" slug="home" />
}
export const generateMetadata = () => pageMeta('ro', 'home')
