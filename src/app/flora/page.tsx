import specii from '../../../content/specii.json'
import { Specii } from '@/site/Specii'
import { Nota, Pagina, meta } from '@/site/ui'

export const metadata = meta('Floră', 'Plante rare și endemice din Parcul Natural Porțile de Fier: laleaua de Cazane, bujorul de Banat, clopoțeii de Cazane.')

export default function Page() {
  return (
    <Pagina cale="/flora" titlu="Floră" lata intro="Pe 0,48% din suprafața țării trăiește aproape jumătate din flora României (Matacă, 2003). Multe specii sunt endemice sau pe Lista Roșie." sursa={[['Floră', 'biodiv2.html']]}>
      <Nota titlu="Priviți și fotografiați, nu culegeți"><p>Cele mai multe dintre aceste plante sunt protejate prin lege. Unele sunt amenințate chiar de culegerea lor ca flori de ornament.</p></Nota>
      <h2>Specii de urmărit</h2>
      <Specii lista={specii.flora} />
      <h2>De unde vin plantele</h2>
      <p>Cele mai multe sunt eurasiatice (32%), urmate de cele mediteraneene (12%), europene (12%), pontice (10%) și central-europene (8%).</p>
    </Pagina>
  )
}
