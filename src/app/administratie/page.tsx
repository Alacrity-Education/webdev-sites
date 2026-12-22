import { Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Administrație', 'Conducerea și personalul Administrației Parcului Natural Porțile de Fier, organigrama și regulamentul de funcționare.')

const RANGERI = ['Dumbravă Nelu Adi', 'Vulpe Ilie', 'Stănciulescu Robert Mitel', 'Cojocinescu Diana Ioana', 'Velimirovici Tvetco', 'Velimirovici Iozefina', 'Tismonariu Gheorghe', 'Pătran Anișoara', 'Cojocinescu Cosmin Florin', 'Fuiorea Ion', 'Divanu Constantin', 'Stancovici Dragan Remus', 'Bengescu Nelu Narcis', 'Stoicovici Ciprian Ovidiu']

export default function Page() {
  return (
    <Pagina cale="/administratie" titlu="Administrație" intro="Parcul este administrat de Regia Națională a Pădurilor – Romsilva, prin R.N.P. Romsilva – Administrația Parcului Natural Porțile de Fier R.A., înființată în 2003." sursa={[['Administrație', 'organigrama.html'], ['Buletinul informativ pe 2025 (PDF)', 'Buletin%20Informativ%202025_felix.pdf']]}>
      <h2>Conducere</h2>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Funcție</th><th>Nume</th></tr></thead>
        <tbody>
          <tr><th scope="row">Director</th><td>ing. Felix Baratky</td></tr>
          <tr><th scope="row">Contabil șef</th><td>Alexandru Dumitru Preda</td></tr>
          <tr><th scope="row">Șef pază</th><td>Viorel-Cătălin Toboiu</td></tr>
        </tbody>
      </table></div>
      <p className="mic">Directorul este cel din buletinul informativ pe 2025, publicat în 2026. Pagina oficială „Administrație” îl arată încă pe Marian Constantin Jiplea.</p>
      <p>Audiențe la director: luni, 10:00–12:00, cu programare. Vedeți <a href="/contact#audiente">Contact</a>.</p>

      <h2>Personal de specialitate</h2>
      <ul>
        <li>Mircea Hristodorescu, tehnologia informației</li>
        <li>Amalia Raluca Dumbravă, biolog</li>
        <li>Marius Frătuțu, consilier juridic</li>
      </ul>
      <Lipsa>cine răspunde acum de relațiile cu comunitățile și educația ecologică, funcție ocupată anterior de Felix Baratky.</Lipsa>

      <h2>Rangeri</h2>
      <ul>{RANGERI.map((r) => <li key={r}>{r}</li>)}</ul>
      <p className="mic">Lista de pe pagina oficială. Concursurile din 2026 pentru posturi de ranger sunt la <a href="/anunturi">Anunțuri</a>.</p>

      <h2>Documente</h2>
      <ul>
        <li><Ext href={of('organigrama2025.pdf')}>Organigrama, 2025 (PDF)</Ext></li>
        <li><Ext href={of('Regulament%20intern%20RNP%2017%2005%202021.pdf')}>Regulamentul de organizare și funcționare, 2021 (PDF)</Ext></li>
        <li><Ext href={of('gdpr.html')}>Declarații de avere și de interese</Ext></li>
      </ul>
    </Pagina>
  )
}
