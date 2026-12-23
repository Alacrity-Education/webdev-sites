import { meta } from '@/site/lang'
import { About } from '@/views/About'

export const metadata = meta('ro', 'about', 'Despre noi', 'Manolo, firmă de transport, service și piese din Arad: istoric din 1994, principii, sediul de 7000 m² și parteneri.')

export default function Page() {
  return <About lang="ro" />
}
