import { Ext, Lipsa, Nota, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Regulamentul Parcului', 'Ce este permis și ce este interzis în Parcul Natural Porțile de Fier: zone, foc, camping, vehicule, permise de acces, peșteri.')

export default function Page() {
  return (
    <Pagina cale="/regulament" titlu="Regulamentul Parcului" intro="Regulamentul face parte din planul de management aprobat prin Ordinul nr. 244/2026. Mai jos sunt punctele care îi privesc pe vizitatori." sursa={[['Planul de management, varianta din 15.10.2025, Anexa 1 (PDF, 71 MB)', 'PM%20PNPF%20revizuit_final_2025.pdf'], ['Regulament, pagina veche', 'paza.html']]}>
      <Nota titlu="Ce text am folosit">
        <p>Rezumatul urmează Anexa 1 din varianta trimisă ministerului la 15 octombrie 2025. Forma aprobată este în <Ext href={of('Plan%20de%20Management%20PNPF.pdf')}>Monitorul Oficial nr. 112 bis (PDF, 514 MB)</Ext> și are întâietate.</p>
        <p>Pagina oficială <Ext href={of('paza.html')}>„Regulament”</Ext> păstrează un text mai vechi, cu unele reguli și amenzi care pot fi depășite.</p>
      </Nota>

      <h2>Zonele parcului</h2>
      <ul>
        <li><strong>Zone de protecție integrală:</strong> cele mai valoroase locuri din parc. Regulile sunt cele mai stricte.</li>
        <li><strong>Zone de management durabil:</strong> fac trecerea spre zonele locuite.</li>
        <li><strong>Zone de dezvoltare durabilă:</strong> restul parcului, unde se desfășoară activitățile oamenilor.</li>
      </ul>

      <h2>Ce este interzis</h2>
      <ul>
        <li>camparea în zonele de protecție integrală</li>
        <li>focul în pădure, în poieni, pe pajiști și în zonele de protecție integrală</li>
        <li>accesul cu mașini, motociclete, ATV-uri sau mopede în afara drumurilor publice și a drumurilor forestiere fără restricții</li>
        <li>accesul cu câini neținuți în lesă în zonele de protecție integrală</li>
        <li>spălarea mașinilor și deversarea de substanțe poluante în ape</li>
        <li>deșeurile lăsate în locuri neautorizate</li>
        <li>distrugerea panourilor, a marcajelor, a refugiilor și a mobilierului</li>
        <li>dislocarea rocilor și prăvălirea lor pe versanți</li>
        <li>marcarea și promovarea de trasee noi fără autorizare</li>
      </ul>

      <h2>Pe traseele omologate</h2>
      <p>Aveți voie să le parcurgeți dacă respectați regulile de pe panourile de la intrare (art. 22).</p>

      <h2 id="permis">În afara traseelor, în zonele de protecție integrală</h2>
      <p>Intrați numai însoțiți de un salariat al administrației sau cu permis de acces individual, eliberat pentru o perioadă determinată (art. 24).</p>
      <h3>Fără permis și fără tarif</h3>
      <ul>
        <li>copiii sub 14 ani însoțiți de părinți, profesor sau ghid</li>
        <li>membrii comunităților locale, proprietarii și administratorii de terenuri</li>
        <li>persoanele cu handicap pentru care legea prevede scutirea</li>
        <li>voluntarii administrației, cu adresă sau contract</li>
        <li>Salvamont, personalul silvic și cel al instituțiilor cu atribuții în parc</li>
      </ul>
      <h3>Jumătate din tarif</h3>
      <p>Elevii peste 14 ani, studenții și pensionarii, cu acte doveditoare.</p>
      <Lipsa>tariful permisului de acces și modul în care se cere.</Lipsa>

      <h2>Activități care cer aviz</h2>
      <ul>
        <li>Escalada și alpinismul în zonele de protecție integrală (art. 20).</li>
        <li>Taberele, concursurile, competițiile sportive și team buildingurile în afara zonelor de dezvoltare durabilă. În zonele de protecție integrală sunt interzise (art. 21).</li>
        <li>Deschiderea sau marcarea de trasee (art. 22).</li>
        <li>Cercetarea științifică (art. 19).</li>
      </ul>
      <p><a href="/avize">Cum cereți avizul</a></p>

      <h2 id="pesteri">Peșteri</h2>
      <p>Până la clasificare, toate peșterile din parc au statut de protecție integrală. Activitățile se fac cu aprobarea Comisiei Patrimoniului Speologic și cu avizul administrației (art. 27). Nu colectați faună, fosile sau formațiuni și nu scrieți pe pereți. În peșterile deschise turiștilor se respectă regulamentul fiecăreia (art. 38).</p>
    </Pagina>
  )
}
