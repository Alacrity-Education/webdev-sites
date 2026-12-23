import { meta } from '@/site/lang'
import { About } from '@/views/About'

export const metadata = meta('en', 'about', 'About us', 'Manolo of Arad, Romania: our history since 1994, principles, the 7,000 m² site and our partners.')

export default function Page() {
  return <About lang="en" />
}
