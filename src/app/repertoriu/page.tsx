import { RepertoirePage } from '@/components/RepertoirePage'
import { page } from '@/site/meta'

export const metadata = page('Repertoriu', 'Toate spectacolele Teatrului Luceafărul Iași, cu vârsta recomandată, sala și durata.')

export default function Page() {
  return <RepertoirePage lead="Spectacolele teatrului, cele mai noi la început. Căutați după titlu sau după vârsta spectatorului." />
}
