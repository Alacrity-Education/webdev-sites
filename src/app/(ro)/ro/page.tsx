import { pageMeta } from '@/lib/meta'
import { Home } from '@/views/Home'

export const metadata = pageMeta('ro', 'home')
export default function Page() {
  return <Home lang="ro" />
}
