import { pageMeta } from '@/lib/meta'
import { Contact } from '@/views/Contact'

export const metadata = pageMeta('ro', 'contact')
export default function Page() {
  return <Contact lang="ro" />
}
