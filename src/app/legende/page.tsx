import { Foto, Lipsa, Pagina, meta } from '@/site/ui'

export const metadata = meta('Legende', 'Legendele Porților de Fier: Babacaia, Gaura cu Muscă, Iorgu Iorgovan, Grota Haiducilor.')

const T = ['Legenda potecii Marcopici (două variante)', 'Legendele Porților de Fier', 'Legenda despre Porțile de Fier', 'Ordin de la divan', 'Legenda Grotei Haiducilor', 'Peștera Gaura cu Muscă', 'Stânca Babacaia (două variante)', 'Mormântul lui Atila', 'Legenda lui Iorgu Iorgovan', 'Legenda construirii Mănăstirii Vodița', 'Legenda izvorului rece', 'Legenda Sîn-Toaderilor', 'Sfinxul', 'Peștera lui Boroancă', 'Voievodul Miron', 'Peștera Voinicilor']

export default function Page() {
  return (
    <Pagina cale="/legende" titlu="Legende" intro="Stâncile, peșterile și potecile defileului au fiecare povestea lor: haiduci, animale fantastice, bătălii." sursa={[['Legende', 'legende.html']]}>
      <Foto src="riunele1_mare.JPG" w={800} h={595} alt="Ziduri vechi ieșind din apa Dunării, cu păsări pe creastă" legenda="Ruinele cetății Drencova, în Dunăre" />
      <h2>Legende din parc</h2>
      <ul>{T.map((t) => <li key={t}>{t}</li>)}</ul>
      <Lipsa>textele legendelor. Pagina oficială le publică numai titlurile.</Lipsa>
    </Pagina>
  )
}
