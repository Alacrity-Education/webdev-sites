import { pageMeta } from '@/lib/meta'
import { Fleet } from '@/views/Fleet'

export const metadata = pageMeta('ro', 'fleet')
export default function Page() {
  return <Fleet lang="ro" />
}
