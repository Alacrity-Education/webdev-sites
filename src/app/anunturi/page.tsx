import anunturi from '../../../content/anunturi.json'
import { dataRo } from '@/site/data'
import { Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Anunțuri', 'Anunțurile publice ale Administrației Parcului Natural Porțile de Fier: concursuri, rezultate și informări pentru turiști.')

export default function Page() {
  return (
    <Pagina cale="/anunturi" titlu="Anunțuri" intro="Anunțurile publicate de administrația parcului, de la cel mai nou. La 22 decembrie 2026 nu era publicat niciun concurs în desfășurare." sursa={[['Anunțuri', 'anunturi.html']]}>
      <h2>Concursuri și angajări</h2>
      <ul className="linkuri">
        {anunturi.map((a) => (
          <li key={a.data} id={`a-${a.data}`}>
            <p className="data">{dataRo(a.data)}</p>
            <h3>{a.titlu}</h3>
            <p><strong>{a.stare}.</strong> {a.text}</p>
            <ul>
              {a.documente.map(([t, u]) => <li key={u}><Ext href={of(u!)}>{t}</Ext></li>)}
            </ul>
          </li>
        ))}
      </ul>
      <h2>Pentru turiști</h2>
      <ul>
        <li><Ext href={of('Anunt_turisti.pdf')}>Anunț pentru turiștii care vizitează parcul (PDF)</Ext>: regimul de frontieră și vipera cu corn. Pe acest site: <a href="/restrictii-si-avertizari">Restricții și avertizări</a>.</li>
      </ul>
      <Lipsa>anunțuri despre trasee închise, lucrări și evenimente. Pagina oficială nu are astfel de anunțuri.</Lipsa>
      <h2>Vedeți și</h2>
      <ul>
        <li><a href="/informare-publica">Informare publică</a>: buletin informativ, hotărâri, situații financiare, audit</li>
        <li><Ext href={of('Buletin%20informativ2015.pdf')}>Buletinul informativ din 2015 (PDF)</Ext></li>
      </ul>
    </Pagina>
  )
}
