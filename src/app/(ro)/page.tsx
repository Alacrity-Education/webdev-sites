import { VIEWS } from '@/components/views'
import { pageMetadata } from '@/lib/meta'

export const metadata = pageMetadata('ro', 'home')

export default function Page() {
  return <VIEWS.home lang="ro" />
}
