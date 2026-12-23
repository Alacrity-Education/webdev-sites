import { meta } from '@/site/lang'
import { Gallery } from '@/views/Gallery'

export const metadata = meta('en', 'gallery', 'Photo gallery', 'Photos of the Manolo workshop, fleet and building in Arad, Romania.')

export default function Page() {
  return <Gallery lang="en" />
}
