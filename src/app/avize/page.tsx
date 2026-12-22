import { EMAIL, Ext, Nota, Pagina, Tel, meta, of } from '@/site/ui'

export const metadata = meta('Documente avizare', 'Cum cereți avizul Administrației Parcului Natural Porțile de Fier: model de cerere, acte necesare, termen și tarife.')

export default function Page() {
  return (
    <Pagina cale="/avize" titlu="Documente avizare" intro="Construcțiile, exploatările, proiectele și cercetările din parc au nevoie de avizul sau acordul administrației." sursa={[['Documente avizare', 'aviz.html'], ['Regulamentul din planul de management, varianta din 15.10.2025 (PDF, 71 MB)', 'PM%20PNPF%20revizuit_final_2025.pdf']]}>
      <h2>Cum procedați</h2>
      <ol>
        <li>Completați <Ext href={of('MODEL%20cerere_aviz.docx')}>modelul de cerere pentru persoane fizice și juridice (Word)</Ext>.</li>
        <li>Pregătiți actele din lista potrivită, mai jos.</li>
        <li>Depuneți documentația la administrație: str. Pamfil Șeicaru nr. 3, Orșova.</li>
        <li>Achitați <a href="/tarife#avize">tariful de analiză</a>. Primiți avizul după plată.</li>
      </ol>
      <Nota titlu="Termen: 30 de zile">
        <p>Termenul curge de la primirea documentației complete sau a informațiilor suplimentare, dacă alt act normativ nu prevede altfel. Avizul poate fi favorabil, favorabil cu condiții sau nefavorabil. Pentru recoltarea ori capturarea de plante și animale sălbatice în scop comercial, termenul este de 5 zile.</p>
        <p>Întrebări: <Tel />, <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </Nota>

      <h2 id="constructii">Construcții și investiții civile sau industriale</h2>
      <p>În zonele de dezvoltare durabilă sau de management durabil.</p>
      <ol>
        <li>Cererea beneficiarului.</li>
        <li>Actul de proprietate sau de administrare a terenului. Dacă administrați sau folosiți temporar terenul, și acordul proprietarului.</li>
        <li>Certificatul de urbanism.</li>
        <li>Memoriul tehnic: lucrările și destinația investiției.</li>
        <li>Planul de încadrare în zonă, conform PUG avizat de parc.</li>
        <li>Planul de detaliu, cu coordonatele topografice ale terenului și ale construcției.</li>
        <li>Studiul de geobiodiversitate, dacă investiția modifică peisajul și se află în zona de management durabil. Îl face o persoană atestată de autoritatea centrală de mediu.</li>
      </ol>

      <h2 id="cariere">Cariere de agregate minerale</h2>
      <p>În zonele de dezvoltare durabilă. Depuneți aceleași acte ca pentru construcții; studiul de geobiodiversitate este cerut întotdeauna.</p>
      <p>Cine prospectează, explorează sau exploatează resursele subsolului trebuie să refacă zonele afectate și să anunțe autoritățile despre orice accident care pune în pericol mediul (OUG 195/2005, art. 94).</p>

      <h2 id="proiecte">Implementarea de proiecte</h2>
      <ol>
        <li>Cererea titularului sau a managerului de proiect.</li>
        <li>Documentația proiectului: acțiuni, locuri, perioadă.</li>
        <li>Lista partenerilor.</li>
        <li>Declarația managerului de proiect că nu se fac alte activități decât cele din proiect și că datele și rezultatele vor fi puse la dispoziția parcului.</li>
        <li>Studiul de geobiodiversitate, dacă activitățile modifică peisajul sau cer intervenții asupra speciilor și habitatelor.</li>
      </ol>
      <p>Proiectele cu finanțare europeană au nevoie de avizul Natura 2000 (OUG 195/2005, art. 52).</p>

      <h2 id="cercetare">Cercetare</h2>
      <ol>
        <li>Cererea pentru acord sau aviz.</li>
        <li>Memoriul: activități, locuri, perioadă, specii și habitate studiate.</li>
        <li>Lista partenerilor.</li>
        <li>Declarația managerului de proiect, ca mai sus, cu obligația de a preda și raportul final integral.</li>
      </ol>

      <h2 id="activitati">Tabere, concursuri și alte activități de grup</h2>
      <p>În afara zonelor de dezvoltare durabilă, taberele, concursurile, competițiile sportive și team buildingurile au nevoie de înștiințare din timp și de aviz prealabil. În zonele de protecție integrală sunt interzise. Vedeți <a href="/regulament">regulamentul</a>.</p>
    </Pagina>
  )
}
