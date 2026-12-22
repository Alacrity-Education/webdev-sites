import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cine-suntem',
  'Cine suntem?',
  'Istoria, misiunea, valorile, structura și partenerii Fundației de Dezvoltare Locală „Speranța” din Târgu Neamț.',
)

const YEARS: [string, string][] = [
  ['1995', 'Pe 8 mai ia ființă Fundația de Întrajutorare a Șomerilor „Speranța”.'],
  ['2001', 'Fundația primește numele de astăzi.'],
  ['2005', 'Încep serviciile sociale pentru persoane cu dizabilități.'],
  ['2007', 'Se deschide Secția Impact, prima unitate protejată din județul Neamț.'],
  ['2014', 'Cumpărăm o mașină accesibilizată, prin proiectul „Purtați pe brațe”.'],
  ['2016', 'Lansăm marca Fapte Verzi și terminăm reabilitarea termică a clădirii.'],
  ['2017', 'Premiul III la Gala Societății Civile.'],
  ['2020', 'În pandemie confecționăm mii de măști și le donăm, în mare parte.'],
  ['2022', 'Devenim prosumator: energia produsă de panourile noastre ajunge în rețea.'],
  ['2025', 'Secția Accept este autorizată ca unitate protejată.'],
]
const SPONSORS =
  'Jumping, Ancey, Fitosem, Doralis, Loona Green, Mondo Industry, Top Jobs, Nonlinear, Precteo, Boed, Fiadov 2006, Ratis Serv, Prelast'

export default async function Page() {
  const [building, diploma] = await Promise.all([photo(2), photo(8)])
  return (
    <>
      <PageHead
        lead="Fundația de Dezvoltare Locală „Speranța” este o organizație neguvernamentală, nonprofit și apolitică din Târgu Neamț."
        title="Cine suntem?"
      />
      <section className="wrap band split top">
        <div className="prose">
          <h2>Istoric</h2>
          <p>Am pornit în 1995 ca Fundația de Întrajutorare a Șomerilor „Speranța”. Primele proiecte au fost finanțate de Uniunea Europeană prin programul PAEM, pentru ocuparea forței de muncă.</p>
          <p>De atunci am dus la capăt peste 30 de proiecte: combaterea șomajului, orientare și formare profesională, turism, servicii sociale, protecția mediului, consultanță pentru firme mici și consiliere pentru cetățeni.</p>
          <p>Proiectele au creat instituții noi, au format specialiști și au legat parteneriate care ne susțin și astăzi.</p>
        </div>
        <Pic className="shot" photo={building} sizes="(min-width: 900px) 34rem, 100vw" />
      </section>

      <section className="tint">
        <div className="wrap band">
          <h2>Ce ne ghidează</h2>
          <Facts
            rows={[
              ['Misiune', 'O comunitate implicată, responsabilă și incluzivă!'],
              ['Viziune', 'Prin creșterea gradului de conștientizare și sensibilizare a comunității locale, căutăm să o implicăm în găsirea unor soluții viabile pentru a rezolva nevoile și a îmbunătăți calitatea vieții grupurilor vulnerabile.'],
              ['Filozofie', 'Optimismul nu înseamnă că ești orb și nu vezi problemele, ci că totdeauna crezi că există o soluție.'],
              ['Valori', 'Responsabilitate socială și individuală, altruism, solidaritate, profesionalism, voință, pasiune.'],
            ]}
          />
        </div>
      </section>

      <section className="wrap band" id="structura">
        <h2>Cum suntem organizați</h2>
        <ul className="cards two text">
          <li className="card">
            <h3>
              <a href="/servicii-sociale">Centrul de zi „Speranța”</a>
            </h3>
            <p>Servicii sociale pentru persoane adulte cu dizabilități din Târgu Neamț și comunele apropiate.</p>
          </li>
          <li className="card">
            <h3>
              <a href="/produse-si-servicii#accept">Secția Accept</a>
            </h3>
            <p>Unitate protejată autorizată din aprilie 2025. Tipar, serigrafie, personalizări și articole textile.</p>
          </li>
          <li className="card">
            <h3>
              <a href="/produse-si-servicii#impact-plus">Secția Impact Plus</a>
            </h3>
            <p>Activitatea economică a fundației, pornită în 2007. Toate veniturile merg în activitățile și proiectele fundației.</p>
          </li>
          <li className="card">
            <h3>SC „Impuls Art TN” SRL</h3>
            <p>Întreprindere socială de inserție, înființată în iulie 2011 după un premiu de 20.000 de euro. Fundația este asociat unic.</p>
            <p>
              <Todo>activitatea firmei în prezent (datele sunt din 2018)</Todo>
            </p>
          </li>
        </ul>
        <h3 className="sub">Conducere și echipă</h3>
        <p>În comunicatul din decembrie 2021, fundația este reprezentată de Elena Velter, președinte.</p>
        <p>
          <Todo>conducerea și echipa de astăzi</Todo>
        </p>
      </section>

      <section className="tint">
        <div className="wrap band split top">
          <div>
            <h2>Repere</h2>
            <dl className="years">
              {YEARS.map(([y, t]) => (
                <div key={y}>
                  <dt>{y}</dt>
                  <dd>{t}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure>
            <Pic className="shot" photo={diploma} sizes="(min-width: 900px) 34rem, 100vw" />
            <figcaption>Premiul III, Gala Societății Civile, 12 iunie 2017</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap band" id="parteneri">
        <h2>Parteneri</h2>
        <Facts
          rows={[
            ['Partener', <Ext href="https://www.expodom.ro/" key="e">Expodom</Ext>],
            ['Rețele', 'Federația Organizațiilor Neguvernamentale pentru Servicii Sociale (FONSS) și Dizabnet, rețeaua furnizorilor de servicii în domeniul dizabilității'],
            ['Sponsori', `În 2019–2022: ${SPONSORS}`],
          ]}
        />
      </section>
    </>
  )
}
