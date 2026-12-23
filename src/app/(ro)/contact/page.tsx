import { meta } from '@/site/pages'
import { Contact } from '@/views/Contact'

export const metadata = meta('contact', 'ro')

export default function Page() {
  return <Contact l="ro" />
}
