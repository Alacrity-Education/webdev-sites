import rezervatii from '../../../content/rezervatii.json'
import { Ext, Foto, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Informații generale', 'Ce este Parcul Natural Porțile de Fier, cele 18 rezervații și siturile Natura 2000.')

export default function Page() {
  return (
    <Pagina cale="/informatii-generale" titlu="Informații generale" lata intro="Parcul Natural Porțile de Fier este arie protejată de interes național, înființată prin Legea nr. 5/2000. Corespunde categoriei V IUCN, „peisaj protejat”." sursa={[['Informații generale', 'index.html'], ['Regulamentul Parcului', 'paza.html'], ['Monografia parcului (PDF)', 'PNPF_monografie_for_web.pdf']]}>
      <p>Un parc natural protejează un peisaj format în timp de oameni și natură împreună. De aceea, activitățile tradiționale ale comunităților din parc și din vecinătate sunt permise.</p>
      <h2>Ce urmărește parcul</h2>
      <ul>
        <li>protecția diversității biologice, etnofolclorice și culturale și a peisajului</li>
        <li>folosirea tradițională a terenurilor și resurselor, fără impact asupra mediului</li>
        <li>turism și recreere</li>
        <li>educație și conștientizare</li>
        <li>cercetare și monitorizarea stării mediului</li>
        <li>colaborarea cu Parcul Național Djerdap din Serbia și cu parcuri similare din Uniunea Europeană</li>
      </ul>
      <Foto src="Balta_Nera6_mare.JPG" w={800} h={598} alt="Zonă umedă cu stuf și ochiuri de apă la Balta Nera" legenda="Balta Nera" />
      <h2 id="rezervatii">Cele 18 rezervații din parc</h2>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Rezervația</th><th>Tip</th><th>Categoria IUCN</th><th>Suprafața</th></tr></thead>
        <tbody>
          {rezervatii.map(([n, t, c, s, f]) => (
            <tr key={n}><th scope="row">{n}{f && <> (<Ext href={of(f)}>fișa PDF</Ext>)</>}</th><td data-l="Tip">{t}</td><td data-l="Categoria IUCN">{c}</td><td data-l="Suprafața" className="numar">{s} ha</td></tr>
          ))}
        </tbody>
      </table></div>
      <h2 id="natura-2000">Situri Natura 2000</h2>
      <ul>
        <li><strong>ROSPA0026 Cursul Dunării–Baziaș–Porțile de Fier</strong>, arie de protecție pentru păsări, 10.124,4 ha</li>
        <li><strong>ROSPA0080 Munții Almăjului–Locvei</strong>, arie de protecție pentru păsări, 118.141,6 ha</li>
        <li><strong>ROSCI0206 Porțile de Fier</strong>, sit de importanță comunitară, 124.293 ha</li>
      </ul>
      <p>Planurile și proiectele din aceste situri trec prin procedurile de evaluare a impactului asupra mediului.</p>
      <h2>Suprafața parcului</h2>
      <p>Legea nr. 5/2000 indică 115.655,80 ha. Planul de management aprobat în 2026 reglementează 128.196 ha, cifră folosită și în buletinul informativ pe 2025. Din 2009, parcul este și sit Ramsar, zonă umedă de importanță internațională.</p>
    </Pagina>
  )
}
