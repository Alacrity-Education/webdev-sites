import { meta } from '@/site/lang'
import { Gallery } from '@/views/Gallery'

export const metadata = meta('ro', 'gallery', 'Galerie foto', 'Fotografii din service-ul Manolo, cu flota și cu sediul din Arad.')

export default function Page() {
  return <Gallery lang="ro" />
}
