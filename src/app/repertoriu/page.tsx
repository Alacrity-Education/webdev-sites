import { RepertoirePage } from '@/components/RepertoirePage'
import { page } from '@/site/meta'

export const metadata = page('Repertoriu', 'Toate spectacolele Teatrului Luceafărul Iași, cu vârsta recomandată, sala și durata.')

export default function Page() {
  return <RepertoirePage lead="Spectacolele teatrului, de la premierele acestei stagiuni la titlurile jucate de zeci de ani." />
}
