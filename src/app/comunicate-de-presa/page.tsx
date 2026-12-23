import type { Metadata } from 'next'

import { PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Comunicate de presă',
  description: 'Finalizarea proiectului „Investiții productive pentru redresarea economică a Doral Steel S.R.L.”, 31.12.2023.',
}

const PDF = 'https://doralsteel.ro/wp-content/uploads/2024/05/Anun%C8%9B-finalizare-proiect-Doral-Steel-cu-furnizori.pdf'
/** Word for word from the company's press release, spelling included. */
const contracts = [
  ['Furnizare cilindru compactor', 'BOMAG', '542.355,00'],
  ['Excavator pe senile', 'UTIROM INVEST KFT', '798.238,00'],
  ['Buldozer', 'KUHN ROMANIA', '1.483.896,20'],
  ['Miniexcavator pe senile', 'UTIROM INVEST KFT', '172.483,29'],
  ['Servicii audit de mediu', 'LD ECO CERT SRL', '2.500,00'],
  ['Servicii management de proiect', 'ALVATRAN CONSULT SRL', '124.350,86'],
  ['Servicii audit financiar', 'EXAUDIT SRL', '5.883,48'],
  ['Servcii GDPR', 'GENERAL DATA INTEGRATION SRL', '3.900,00'],
  ['Servicii publiciatate proiect', 'LIFEVISION FILMS SRL', '200,00'],
]

export default function Page() {
  return (
    <>
      <PageHead title="Comunicate de presă" />
      <article className="wrap section-tail notice">
        <div className="notice-logos">
          <img src="/images/ue.png" width={301} height={180} alt="Uniunea Europeană" />
          <img src="/images/guvern.png" width={300} height={180} alt="Guvernul României" />
          <img src="/images/instrumente-structurale.png" width={300} height={180} alt="Instrumente Structurale 2014-2020" />
        </div>
        <p>DATA: 31.12.2023</p>
        <h2>FINALIZAREA PROIECTULUI INVESTIȚII PRODUCTIVE PENTRU REDRESAREA ECONOMICĂ A DORAL STEEL S.R.L.<br />Cod RUE: 526; Cod SMIS: 159313</h2>
        <p><strong>S.C. DORAL STEEL S.R.L.</strong>, cu sediul în Mun. Bistrița, Str. Garoafei nr. 7, Scara A, Ap. 6, jud. Bistrița-Năsăud, cod poștal 420008, România, anunță finalizarea cu succes a proiectului <em>”Investiții productive pentru redresarea economică a DORAL STEEL S.R.L.”</em>, care a primit finanțare nerambursabilă în baza contractului de finanțare nr. 632/POC/411/AS/04.02.2023 semnat cu <strong>Ministerul Investițiilor și Proiectelor Europene</strong>, în calitate de Autoritate de Management pentru Programul Operațional Competitivitate 2014-2020.</p>
        <p>Proiectul s-a derulat pe o perioadă de 11 luni, respectiv de la 04.02.2023 până la 31.12.2023 și a urmărit atingerea următoarelor obiective:</p>
        <p><strong>Obiectivul General:</strong> Consolidarea pe piața regională a lucrărilor de pregătire a terenului, prin realizarea de investiții pentru modernizarea și dezvoltarea întreprinderii. Se are în vedere creșterea competitivității economice prin achiziția de echipamente moderne; dezvoltarea întreprinderii este considerată a fi o prioritate strategică importantă, astfel încât aceasta să isi consolideze poziția pe piața de profil și, in acelasi timp, să se extindă pe noi piețe.</p>
        <p><strong>Obiective Specifice:</strong></p>
        <ol>
          <li>Achiziție de echipamente cu un pronunțat caracter ”verde” încorporând tehnologii de ultimă generație;</li>
          <li>Creșterea contribuției la atingerea obiectivelor de mediu;</li>
          <li>Relansarea economică a întreprinderii prin ameliorarea efectelor pandemiei COVID 19</li>
        </ol>
        <p><strong>Valoarea totală a proiectului</strong> a fost de 3.453.027,14 lei, din care asistență financiară nerambursabilă în valoare de 2.062.431,32 lei (1.727.615,93 lei din Fondul European de Dezvoltare Regională și 334.815,39 lei din Bugetul Național)</p>
        <p><strong>Rezultate și impact:</strong> au fost achiziționate echipamente cu un pronunțat caracter „verde” încorporând tehnologii de ultimă generație care permit reducerea consumului energetic și creșterea contribuției la atingerea obiectivelor de mediu; relansarea economică a întreprinderii prin ameliorarea efectelor pandemiei COVID 19 prin creșterea cifrei de afaceri și redresarea economică a companiei.</p>
        <table>
          <caption>Contractele semnate in cadrul proiectului au fost:</caption>
          <thead><tr><th>Tip contract</th><th>Furnizor</th><th>Valoare contractata LEI (cu TVA inclus)</th></tr></thead>
          <tbody>{contracts.map(([type, firm, value]) => <tr key={type}><td>{type}</td><td>{firm}</td><td>{value}</td></tr>)}</tbody>
        </table>
        <p><strong>Proiect co-finanțat din Fondul European de Dezvoltare Regională prin Programul Operațional Competitivitate 2014-2020</strong></p>
        <p className="more"><a href={PDF}>Comunicatul în PDF (163 KB)</a></p>
      </article>
    </>
  )
}
