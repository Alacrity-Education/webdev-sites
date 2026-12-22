import { Ext, Foto, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Forme de turism', 'Drumeție, observarea păsărilor, peșteri, bicicletă, turism nautic și cultural în Parcul Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/forme-de-turism" titlu="Forme de turism" intro="Defileul are natură, istorie și sate vii, așa că aici se întâlnesc aproape toate formele de turism." sursa={[['Forme de turism', 'forme_turism.html'], ['Obiective turistice (PDF)', 'obiective_turistice.pdf']]}>
      <h2>Drumeție</h2>
      <p>Cele <a href="/trasee">15 trasee marcate</a> duc la punctele de belvedere de la Cazanele Mari și Cazanele Mici, pe Trescovăț sau deasupra Orșovei.</p>
      <h2>Observarea păsărilor</h2>
      <p>Zonele umede de pe cele două maluri sunt potrivite pentru birdwatching. Există două observatoare de păsări amenajate.</p>
      <Foto src="divici4_mare.JPG" w={800} h={595} alt="Stuf și apă liniștită, cu o barcă în depărtare, la Divici" legenda="Zona umedă Divici–Pojejena" />
      <h2>Bicicletă</h2>
      <p>Administrația a marcat două trasee tematice pentru bicicletă: <a href="/trasee/balta-nera-ostrov-moldova-veche">Balta Nera–Ostrov Moldova Veche</a> și <a href="/trasee/valea-morilor-de-apa">Valea Morilor de Apă</a>. Respectați <a href="/reguli-de-vizitare#biciclete">regulile pentru bicicliști</a>.</p>
      <h2>Peșteri</h2>
      <p>Cele mai cunoscute sunt Ponicova, Gaura cu Muscă, Peștera cu Apă din Valea Polevii, Zamonița și Veterani. Pentru Peștera Veterani administrația oferă <a href="/tarife#ghidaj">ghidaj</a>. Citiți întâi <a href="/reguli-de-vizitare#pesteri">regulile pentru peșteri</a>.</p>
      <Foto src="punicova4_mare.jpg" w={800} h={597} alt="Doi drumeți cu căști la intrarea în Peștera Ponicova" legenda="Peștera Ponicova" />
      <h2>Turism cultural</h2>
      <ul>
        <li>Antichitate: cetățile dacice de la Divici și Stânca Liubcovei, castrul roman și piciorul Podului lui Apolodor</li>
        <li>Evul mediu: ruinele cetăților Sf. Ladislau, Drencova și Tricule</li>
        <li>Istorie modernă: Peștera Veterani, Complexul Hidroenergetic și de Navigație Porțile de Fier I</li>
        <li>Tabula Traiana și chipul lui Decebal sculptat în stâncă</li>
      </ul>
      <Foto src="decebal6_mare.jpg" w={800} h={598} alt="Chipul lui Decebal sculptat în stâncă, deasupra podului de la Mraconia" legenda="Chipul lui Decebal, la Mraconia" />
      <h2>Turism ecumenic</h2>
      <p>Mănăstirea Vodița, Mănăstirea Sf. Ana, Catedrala Catolică din Orșova și Mănăstirea Mraconia sunt cele mai cunoscute lăcașuri.</p>
      <h2>Turism rural</h2>
      <p>Satele defileului primesc oaspeți în gospodării și pensiuni. Vedeți <a href="/cazare">Posibilități de cazare</a> și <a href="/evenimente">Evenimente tradiționale</a>.</p>
      <h2>Turism nautic</h2>
      <p>Lacul de acumulare Porțile de Fier I permite sporturi nautice și plimbări cu barca. Respectați <a href="/reguli-de-vizitare#ambarcatiuni">regulile de pe apă</a>.</p>
      <h2>Lista completă</h2>
      <p><Ext href={of('obiective_turistice.pdf')}>Obiective turistice în parc (PDF)</Ext>: situri arheologice, biserici, muzee, sărbători.</p>
    </Pagina>
  )
}
