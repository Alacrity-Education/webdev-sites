import { Ext, Pagina, Tel, meta, of } from '@/site/ui'

export const metadata = meta('Activități educative', 'Centre de informare și activități educative în Parcul Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/activitati-educative" titlu="Activități educative" intro="Educația ecologică se face mai ales în școli, prin dezbateri organizate cu primăriile și cu ONG-urile din zonă și în centrele de informare ale parcului." sursa={[['Activități educative', 'comunitati2.html'], ['Reguli de vizitare', 'regulii_de_vizitare.html']]}>
      <h2>Unde vă puteți informa acum</h2>
      <p>Centrul de Vizitare din Orșova este deschis tot anul, iar punctele de la Dubova, Mraconia și Coronini între 1 mai și 30 septembrie. Vedeți <a href="/reguli-de-vizitare#informare">programul</a>. Pentru grupuri de elevi, sunați înainte la <Tel />.</p>
      <h2>Ce aflați în centre</h2>
      <ul>
        <li>ce face administrația pentru natură și pentru activitățile tradiționale</li>
        <li>care sunt speciile vulnerabile și cum le puteți proteja</li>
        <li>regulamentul și planul de management</li>
        <li>reguli de vizitare, trasee, cazare și puncte de interes</li>
      </ul>
      <h2>Centre create prin proiectul LIFE Nature</h2>
      <p>Pagina oficială enumeră patru centre de informare-documentare: Moldova Nouă (Ocolul Silvic), Berzasca (Casa Culturală), Orșova (Primărie) și Drobeta-Turnu Severin (Muzeul Regiunii Porțile de Fier). Nu apar în lista de puncte de informare din decembrie 2026, așa că întrebați înainte dacă primesc vizitatori.</p>
      <h2>Materiale</h2>
      <ul>
        <li><Ext href={of('B.9.1_Ghid%20educational.PDF')}>Ghid educațional despre biodiversitate și peisaje (PDF, 97 MB)</Ext></li>
        <li><Ext href={of('infografice2.html')}>Infografice despre speciile din parc</Ext></li>
        <li><a href="/proiecte">Proiecte cu școlile</a></li>
      </ul>
    </Pagina>
  )
}
