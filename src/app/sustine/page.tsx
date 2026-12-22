import { Copy } from '@/site/components/Copy'
import { PageHead, Todo } from '@/site/components/ui'
import { CIF, EMAIL, IBAN, PHONE, SITE_NAME } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/sustine',
  'Susține fundația',
  'Trei moduri de a susține Fundația „Speranța” din Târgu Neamț: 3,5% din impozitul pe venit, sponsorizarea firmei tale sau o comandă din atelier.',
)

export default function Page() {
  return (
    <>
      <PageHead
        lead="Donațiile și sponsorizările au adus 31% din veniturile fundației și ale centrului de zi în 2022."
        title="Susține fundația"
      />
      <section className="wrap band">
        <h2>Datele fundației</h2>
        <dl className="bank card-like">
          <div>
            <dt>Denumire</dt>
            <dd>
              {SITE_NAME} <Copy value={SITE_NAME} what="denumirea" />
            </dd>
          </div>
          <div>
            <dt>Cod de identificare fiscală</dt>
            <dd>
              {CIF} <Copy value={CIF} what="codul fiscal" />
            </dd>
          </div>
          <div>
            <dt>Cont bancar, Banca Transilvania</dt>
            <dd>
              {IBAN} <Copy value={IBAN.replaceAll(' ', '')} what="contul bancar" />
            </dd>
          </div>
        </dl>
      </section>

      <section className="tint">
        <div className="wrap band">
          <h2>Cum poți ajuta</h2>
          <ul className="cards three text">
            <li className="card" id="impozit">
              <h3>3,5% din impozitul pe venit</h3>
              <p>Dacă ești salariat, persoană fizică autorizată sau ai o întreprindere individuală, poți cere ca 3,5% din impozitul pe venit să ajungă la fundație.</p>
              <p>În cerere treci datele de mai sus.</p>
              <p>
                <Todo>formularul și termenul pentru anul în curs</Todo>
              </p>
            </li>
            <li className="card" id="firme">
              <h3>Sponsorizare de la firma ta</h3>
              <p>Cere contractul de sponsorizare la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Îl completezi cu datele firmei și suma, apoi îl trimiți înapoi. Primești contractul semnat.</p>
              <p>Modelul din 2016 de pe site-ul oficial are un cont bancar vechi. Contul de mai sus este cel de pe pagina oficială pentru 3,5%.</p>
              <p>Întreabă-⁠ți contabilul cât din sponsorizare poți scădea din impozit.</p>
            </li>
            <li className="card" id="cumpara">
              <h3>Cumpără din atelier</h3>
              <p>Comandă tipărituri, textile sau decorațiuni. Banii se întorc în serviciile sociale și în proiecte.</p>
              <p>Firmele pot lucra și cu Secția Accept, unitate protejată autorizată.</p>
              <p>
                <a href="/produse-si-servicii">Produse și servicii</a>
              </p>
            </li>
          </ul>
          <p className="more-gap">
            Ai întrebări? Sună la <a href={PHONE.href}>{PHONE.label}</a> sau scrie la{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
