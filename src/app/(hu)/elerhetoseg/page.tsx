import { pageMeta } from '@/lib/meta'
import { Contact } from '@/views/Contact'

export const metadata = pageMeta('hu', 'contact')
export default function Page() {
  return <Contact lang="hu" />
}
