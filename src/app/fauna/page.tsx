import specii from '../../../content/specii.json'
import { Specii } from '@/site/Specii'
import { Foto, Pagina, meta } from '@/site/ui'

export const metadata = meta('Faună', 'Animale protejate din Parcul Natural Porțile de Fier: insecte, raci, lilieci, reptile, păsări de apă și mamifere.')

export default function Page() {
  return (
    <Pagina cale="/fauna" titlu="Faună" lata intro="Clima blândă, apele și pădurile fac din parc un loc bogat în insecte, pești, reptile, păsări și lilieci. Multe grupe sunt încă puțin studiate." sursa={[['Faună', 'biodiv3.html'], ['Monografia parcului, 2021 (PDF)', 'PNPF_monografie_for_web.pdf']]}>
      <h2>Păsări, reptile, mamifere</h2>
      <ul>
        <li><strong>Pe Dunăre:</strong> rața cu ciuf, rața roșie, barza neagră, cormoranul mic, egreta mică.</li>
        <li><strong>În păduri și pe pajiști:</strong> acvile, șorecari, ghionoaia sură, ciocănitoarea neagră.</li>
        <li><strong>Reptile emblematice:</strong> țestoasa lui Hermann și <a href="/restrictii-si-avertizari#vipera">vipera cu corn</a>. Nu luați țestoase din natură: în afara arealului nu supraviețuiesc iernii.</li>
        <li><strong>Mamifere:</strong> popândăul, vidra, lupul, râsul, ursul și numeroși lilieci.</li>
      </ul>
      <Foto src="/images/fluturi.webp" w={1000} h={750} alt="Doi fluturi albi cu dungi negre, pe pământ" legenda="Fluturi din parc" />
      <h2>Nevertebrate protejate</h2>
      <Specii lista={specii.fauna} />
    </Pagina>
  )
}
