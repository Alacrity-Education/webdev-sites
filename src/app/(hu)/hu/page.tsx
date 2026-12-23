import { PageView } from '@/components/PageView'
import { pageMeta } from '@/lib/meta'

export default function Home() {
  return <PageView lang="hu" slug="home" />
}
export const generateMetadata = () => pageMeta('hu', 'home')
