import { meta } from '@/site/pages'
import { Dictionary } from '@/views/Dictionary'

export const metadata = meta('dictionary', 'ro')
export default function Page() {
  return <Dictionary l="ro" />
}
