import { VIEWS } from '@/components/views'
import { pageMetadata } from '@/lib/meta'

export const metadata = pageMetadata('hu', 'home')

export default function Page() {
  return <VIEWS.home lang="hu" />
}
