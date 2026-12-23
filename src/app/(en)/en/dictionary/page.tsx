import { meta } from '@/site/pages'
import { Dictionary } from '@/views/Dictionary'

export const metadata = meta('dictionary', 'en')
export default function Page() {
  return <Dictionary l="en" />
}
