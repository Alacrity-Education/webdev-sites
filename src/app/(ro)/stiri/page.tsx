import { meta } from '@/site/pages'
import { News } from '@/views/News'

export const metadata = meta('news', 'ro')

export default function Page() {
  return <News l="ro" />
}
