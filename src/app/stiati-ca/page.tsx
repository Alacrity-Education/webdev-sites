import { Pagina, meta } from '@/site/ui'

export const metadata = meta('Știați că…', 'Curiozități despre natură, publicate de administrația Parcului Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/stiati-ca" titlu="Știați că…" sursa={[['Știați că...', 'biodiv5.html'], ['Flora', 'biodiv2.html'], ['Istoricul cercetărilor', 'biodiv1.html']]}>
      <ul className="linkuri">
        <li><h2>Peștera Veterani</h2><p>Este prima peșteră cartată din lume.</p></li>
        <li><h2>Șoimul călător</h2><p>Este cel mai rapid animal de pe Pământ.</p></li>
        <li><h2>Un hectar de pădure</h2><p>Într-⁠o zi călduroasă elimină 180–200 kg de oxigen și absoarbe 220–280 kg de dioxid de carbon.</p></li>
        <li><h2>Ursul</h2><p>Nu hibernează propriu-zis. Intră într-⁠o stare de latență și iese din bârlog în zilele calde de iarnă.</p></li>
        <li><h2>Graurii</h2><p>Imită cântecul altor păsări și sunetele din jur.</p></li>
        <li><h2>Colilia de Dunăre</h2><p>A fost descoperită chiar aici, în timpul cercetărilor dinaintea construirii barajului.</p></li>
      </ul>
    </Pagina>
  )
}
