import { meta } from '@/site/pages'
import { Home } from '@/views/Home'

export const metadata = meta('home', 'en')

export default function Page() {
  return <Home l="en" />
}
