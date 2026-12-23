import { meta } from '@/site/pages'
import { Incoterms } from '@/views/Dictionary'

export const metadata = meta('incoterms', 'ro')
export default function Page() {
  return <Incoterms l="ro" />
}
