import { pageMeta } from '@/lib/meta'
import { Services } from '@/views/Services'

export const metadata = pageMeta('ro', 'services')
export default function Page() {
  return <Services lang="ro" />
}
