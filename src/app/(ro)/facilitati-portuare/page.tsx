import { meta } from '@/site/pages'
import { Terminal } from '@/views/Terminal'

export const metadata = meta('terminal', 'ro')

export default function Page() {
  return <Terminal l="ro" />
}
