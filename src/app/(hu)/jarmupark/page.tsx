import { pageMeta } from '@/lib/meta'
import { Fleet } from '@/views/Fleet'

export const metadata = pageMeta('hu', 'fleet')
export default function Page() {
  return <Fleet lang="hu" />
}
