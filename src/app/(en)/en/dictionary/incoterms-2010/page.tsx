import { meta } from '@/site/pages'
import { Incoterms } from '@/views/Dictionary'

export const metadata = meta('incoterms', 'en')
export default function Page() {
  return <Incoterms l="en" />
}
