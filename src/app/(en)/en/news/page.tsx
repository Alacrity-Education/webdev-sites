import { meta } from '@/site/pages'
import { News } from '@/views/News'

export const metadata = meta('news', 'en')

export default function Page() {
  return <News l="en" />
}
