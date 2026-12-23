import { CallBand, A, PageHead } from '@/components/Bits'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

const YEARS = [
  { when: '1991', text: 'EMSAR începe cu materiale de referință standardizate.' },
  { when: '1993', text: 'Domeniul de activitate se lărgește. Noi furnizori aduc o gamă largă de materiale de laborator: sticlărie, produse din cauciuc, hârtie de filtru, instrumentar.' },
  { when: 'După 1994', text: 'Echipa se mărește, iar firma începe să comercializeze și aparatură de laborator: etuve, incubatoare, balanțe, cuptoare, agitatoare, distilatoare.' },
]
const BRANDS = ['Hirschmann Laborgeräte', 'Cytiva', 'Bochem Laborbedarf', 'Deutsch & Neumann', 'Vitrum', 'IDL Laborbedarf']

export default async function About() {
  const page = await getPage('despre-noi')
  return (
    <>
      <PageHead lead={page.lead} title={page.title} />
      <section className="band">
        <div className="wrap">
          <h2>Cum a crescut firma</h2>
          <p>EMSAR: Echipamente, Materiale, Servicii, Analize Rapide.</p>
          <ol className="years">
            {YEARS.map((y) => (
              <li key={y.when}>
                <h3>{y.when}</h3>
                <p>{y.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band pale">
        <div className="wrap cols">
          <div>
            <h2>Analiza apei</h2>
            <p>Din prezentarea firmei: EMSAR își concentrează atenția pe comercializarea aparaturii și consumabilelor pentru analiza apei potabile și a apei uzate, conform normelor Uniunii Europene.</p>
            <p>
              <A href="/produse/analiza-apei">Sisteme pentru analiza apei</A>
            </p>
          </div>
          <div>
            <h2>Furnizori</h2>
            <p>Cei mai importanți furnizori ai firmei sunt din Germania, S.U.A., Cehia, Spania și Elveția. EMSAR este distribuitor în România al firmelor:</p>
            <ul className="brands">
              {BRANDS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>Pentru lista actuală de mărci, sunați înainte de a comanda.</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap narrow">
          <h2>Certificare ISO 9001</h2>
          <p>{'Certificatul SRAC nr. 2528 (ISO 9001:2000) a fost valabil între 11\u00a0februarie 2005 și 11\u00a0februarie 2008. Pentru certificatul în vigoare, contactați-ne.'}</p>
          <p>
            <A href="https://emsar.ro/docs/certificat1.pdf">Certificat SRAC, 2005–2008 (PDF)</A>
          </p>
          <p>
            <A href="https://emsar.ro/docs/certificat2.pdf">Certificat IQNet, 2005–2008 (PDF)</A>
          </p>
        </div>
      </section>
      <CallBand />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('despre-noi')
  return pageMetadata('/despre-noi', p.title, p.meta.description)
}
