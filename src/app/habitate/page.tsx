import habitate from '../../../content/habitate.json'
import { Pagina, meta } from '@/site/ui'

export const metadata = meta('Habitate', 'Tipurile de habitate de interes comunitar din Parcul Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/habitate" titlu="Habitate" intro="Vegetația parcului este alcătuită din păduri, tufărișuri și pajiști, cu pădurea dominantă. Tot parcul este inclus în situl ROSCI0206 Porțile de Fier." sursa={[['Habitate', 'biodiv4.html']]}>
      <h2>Habitate de interes comunitar</h2>
      <p>Asteriscul marchează habitatele prioritare.</p>
      <div className="tabel"><table>
        <thead><tr><th>Cod Natura 2000</th><th>Tipul de habitat</th></tr></thead>
        <tbody>{habitate.map(([c, d]) => <tr key={c}><th scope="row" className="numar">{c}</th><td>{d}</td></tr>)}</tbody>
      </table></div>
    </Pagina>
  )
}
