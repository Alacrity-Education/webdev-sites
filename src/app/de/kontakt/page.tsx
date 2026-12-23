import { Contact } from '@/components/pages'
import { meta } from '@/site/routes'

export const metadata = meta('de', 'contact')
export default function Page() {
  return <Contact l="de" />
}
