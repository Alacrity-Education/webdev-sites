import { meta } from '@/site/pages'
import { Certificates } from '@/views/Certificates'

export const metadata = meta('certificates', 'ro')

export default function Page() {
  return <Certificates l="ro" />
}
