import { EMAIL, Lipsa, Nota, Pagina, Tel, meta } from '@/site/ui'

export const metadata = meta('Reguli de vizitare', 'Reguli pentru trasee, ambarcațiuni, biciclete, peșteri, foc, camping, animale de companie și fotografiere în Parcul Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/reguli-de-vizitare" titlu="Reguli de vizitare" intro="Accesul în parc este liber, cu excepția zonelor de protecție integrală, unde intrați numai însoțiți de reprezentanții administrației parcului." sursa={[['Reguli de vizitare', 'regulii_de_vizitare.html'], ['Regulamentul din planul de management, varianta din 15.10.2025 (PDF, 71 MB)', 'PM%20PNPF%20revizuit_final_2025.pdf']]}>
      <Nota titlu="Pe scurt">
        <ul>
          <li>Aveți la dumneavoastră actul de identitate: zona este în regim de frontieră.</li>
          <li>Purtați încălțăminte închisă, în orice anotimp.</li>
          <li>Rămâneți pe traseul marcat.</li>
          <li>Nu faceți focul în locuri neamenajate și nu lăsați deșeuri, nici biodegradabile.</li>
          <li>Nu culegeți plante, nu atingeți animalele, nu faceți zgomot.</li>
          <li>Țineți câinii și pisicile sub control.</li>
        </ul>
      </Nota>

      <h2 id="acces">Accesul în parc</h2>
      <p>Intrările sunt pe DN6 la Drobeta-Turnu Severin și la Orșova, pe DN57 la Naidăș și pe DN57A la Socol.</p>
      <p>Pentru zonele de protecție integrală, sursele oficiale nu spun același lucru:</p>
      <ul>
        <li><strong>Regulile de vizitare</strong>, pagină actualizată la 18 decembrie 2026: accesul este permis doar în prezența reprezentanților administrației.</li>
        <li><strong>Regulamentul din planul de management</strong> (varianta din 15 octombrie 2025): pe traseele omologate puteți merge respectând panourile de la intrare; în afara lor aveți nevoie de un angajat al parcului sau de un <a href="/regulament#permis">permis de acces individual</a>.</li>
      </ul>
      <Lipsa>ce regulă se aplică pe traseele marcate care trec prin zone de protecție integrală. Până atunci, întrebați la <Tel /> înainte de plecare.</Lipsa>

      <h2 id="informare">Puncte de informare</h2>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Punct</th><th>Perioadă</th><th>Program</th></tr></thead>
        <tbody>
          <tr><th scope="row">Centrul de Vizitare, Orșova, Centru Civic nr. 2</th><td data-l="Perioadă">permanent</td><td data-l="Program">08:00–16:30</td></tr>
          <tr><th scope="row">Centrul de Informare-Documentare Dubova</th><td data-l="Perioadă">1 mai – 30 septembrie</td><td data-l="Program">08:00–16:30</td></tr>
          <tr><th scope="row">Punctul de Informare Mraconia</th><td data-l="Perioadă">1 mai – 30 septembrie</td><td data-l="Program">08:00–16:30</td></tr>
          <tr><th scope="row">Punctul de Informare Coronini</th><td data-l="Perioadă">1 mai – 30 septembrie</td><td data-l="Program">08:00–16:30</td></tr>
        </tbody>
      </table></div>
      <Lipsa>zilele din săptămână în care sunt deschise aceste puncte.</Lipsa>

      <h2 id="trasee">Pe trasee</h2>
      <ul>
        <li>Verificați prognoza meteo.</li>
        <li>Întrebați administrația parcului despre starea traseului, dificultate și durată: <Tel /> sau <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</li>
        <li>Echipați-vă pentru anotimp. Încălțămintea închisă (bocanc, gheată) este obligatorie. Vara se recomandă haine deschise la culoare.</li>
        <li>Luați destule lichide și evitați alcoolul, care deshidratează.</li>
        <li>Nu distrugeți marcajele și indicatoarele.</li>
        <li>Nu vă abateți de la traseul marcat.</li>
        <li>Fiți atenți unde călcați și unde vă așezați: aici trăiește <a href="/restrictii-si-avertizari#vipera">vipera cu corn</a>.</li>
        <li>Nu colectați plante sau animale, nu atingeți animalele sălbatice și nu faceți zgomot.</li>
        <li>Nu aruncați deșeuri de niciun fel. Și resturile biodegradabile atrag animalele sălbatice.</li>
        <li>Nu lăsați libere animalele de companie, pentru siguranța lor și a animalelor sălbatice.</li>
        <li>Nu mergeți cu mijloace motorizate pe traseele turistice, în afara porțiunilor comune cu drumurile publice.</li>
      </ul>

      <h2 id="foc-si-cort">Foc și cort</h2>
      <ul>
        <li>Nu faceți focul în locuri neamenajate și nu lăsați în urmă foc deschis sau cărbuni aprinși.</li>
        <li>Nu săpați șanțuri în jurul corturilor.</li>
        <li>Camparea este interzisă în zonele de protecție integrală, potrivit <a href="/regulament">regulamentului</a>.</li>
      </ul>
      <Lipsa>lista locurilor amenajate pentru foc și campare.</Lipsa>

      <h2 id="ambarcatiuni">Pe apă</h2>
      <ul>
        <li>Respectați legislația privind dotarea ambarcațiunilor și siguranța persoanelor.</li>
        <li>Nu poluați apa cu combustibil sau ulei. Dacă motorul se defectează și pierde combustibil sau ulei, luați măsuri imediat.</li>
        <li>Urmați instrucțiunile conducătorului de ambarcațiune la îmbarcare.</li>
        <li>Nu consumați băuturi alcoolice pe ambarcațiune.</li>
        <li>Nu aruncați deșeuri.</li>
      </ul>

      <h2 id="observare">Observarea plantelor și a animalelor</h2>
      <ul>
        <li>În zonele de protecție integrală mergeți numai însoțiți de personalul administrației.</li>
        <li>Cereți administrației detalii despre traseu și despre specia care vă interesează.</li>
        <li>Nu colectați, nu distrugeți și nu vătămați plante sau animale, în niciun stadiu de viață.</li>
      </ul>

      <h2 id="foto">Fotografiere și filmare</h2>
      <p>Sunt permise doar în scopuri educaționale. Fotografierea și filmarea în scop comercial <a href="/tarife#filmare">se tarifează</a>.</p>

      <h2 id="vehicule">Mașini și motociclete</h2>
      <p>Vehiculele motorizate au voie doar pe drumurile publice.</p>

      <h2 id="biciclete">Cu bicicleta</h2>
      <ul>
        <li>Verificați prognoza și întrebați administrația despre starea traseului și despre locuri de înnoptat.</li>
        <li>Alegeți bicicleta potrivită traseului și luați un minim de scule pentru reparații.</li>
        <li>Încălțămintea închisă este obligatorie. Luați destule lichide.</li>
        <li>Nu vă abateți de la traseul marcat și nu aruncați deșeuri.</li>
      </ul>

      <h2 id="pesteri">În peșteri</h2>
      <ul>
        <li>Verificați prognoza, ca să evitați viiturile.</li>
        <li>Întrebați administrația despre acces și despre gradul de dificultate al peșterii.</li>
        <li>În zonele de protecție integrală intrați numai cu personalul administrației.</li>
        <li>Nu vă aventurați pe trasee dificile fără pregătire și echipament.</li>
        <li>Purtați încălțăminte închisă și o lampă frontală, cu baterii de schimb.</li>
        <li>Nu faceți zgomot: în aproape orice peșteră trăiesc lilieci.</li>
        <li>Nu faceți foc, nu fumați și nu lăsați deșeuri în peșteră.</li>
      </ul>
    </Pagina>
  )
}
