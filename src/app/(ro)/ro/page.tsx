import { PageView } from '@/components/PageView'
import { pageMeta } from '@/lib/meta'

export default function Home() {
  return <PageView lang="ro" href="/ro" />
}
export const generateMetadata = () => pageMeta('ro', '/ro')
