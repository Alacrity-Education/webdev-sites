import { Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/servicii-sociale',
  'Servicii sociale: Centrul de zi „Speranța”',
  'Centrul de zi pentru persoane adulte cu dizabilități „Speranța” din Târgu Neamț: cui se adresează, ce servicii oferă și cum iei legătura.',
)

export default async function Page() {
  const [croset, lumanari, broderie, trandafiri] = await Promise.all([photo(5), photo(6), photo(4), photo(7)])
  return (
    <>
      <PageHead
        lead="Aici, persoanele cu dizabilități învață să se descurce singure, lucrează în atelier și se pregătesc pentru un loc de muncă."
        title="Centrul de zi pentru persoane adulte cu dizabilități „Speranța”"
      />
      <section className="wrap band split top">
        <div>
          <h2>Cui ne adresăm</h2>
          <Facts
            rows={[
              ['Vârsta', '18–54 de ani'],
              ['Situația', 'persoane cu grad mediu sau accentuat de handicap, care locuiesc în familie sau vin din școli speciale și centre de plasament'],
              ['Zona', 'orașul Târgu Neamț și comunele învecinate'],
              ['Locuri', 'până la 25 de persoane'],
              ['Cost', <>din 2018 există coplată. <Todo key="c">valoarea actuală</Todo></>],
              ['Program', <Todo key="p">zile și ore</Todo>],
            ]}
          />
          <p className="source">
            Vârsta este cea de pe pagina oficială „Cine suntem?”, iar coplata apare în rapoartele 2017–2018 și 2019–2022.
            Prezentarea din 2012 dădea 16–55 de ani și servicii gratuite.
          </p>
        </div>
        <Pic className="shot" photo={croset} sizes="(min-width: 900px) 34rem, 100vw" />
      </section>

      <section className="tint">
        <div className="wrap band">
          <h2>Ce servicii oferim</h2>
          <ul className="ticks">
            <li>Consiliere socială, psihologică și juridică pentru persoanele cu dizabilități și familiile lor</li>
            <li>Testarea aptitudinilor și a funcțiilor motrice, evaluare, orientare și formare profesională</li>
            <li>Pregătire vocațională prin terapie ocupațională</li>
            <li>Sprijin pentru găsirea și păstrarea unui loc de muncă, pe piața liberă sau în unități protejate</li>
            <li>Recuperare, reabilitare fizică și asistență socio-medicală</li>
          </ul>
          <ul className="cards three pics">
            {[lumanari, broderie, trandafiri].map((p) => (
              <li className="card" key={p.id}>
                <Pic photo={p} sizes="(min-width: 900px) 24rem, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band split top">
        <div className="prose">
          <h2>Rezultate</h2>
          <p>Din 2005 până în 2022, serviciile au funcționat neîntrerupt. În total, 32 de persoane cu dizabilități și-⁠au găsit un loc de muncă cu ajutorul centrului.</p>
          <table>
            <caption className="vh">Beneficiari și persoane angajate, 2019–2022</caption>
            <thead>
              <tr>
                <th scope="col">Anul</th>
                <th scope="col">Beneficiari</th>
                <th scope="col">Ajutați să se angajeze</th>
              </tr>
            </thead>
            <tbody>
              {[[2019, 9, 3], [2020, 8, 1], [2021, 8, 1], [2022, 10, 1]].map(([y, b, e]) => (
                <tr key={y}>
                  <th scope="row">{y}</th>
                  <td>{b}</td>
                  <td>{e}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Sursa: <a href="/rapoarte">raportul de activitate 2019–2022</a>.
          </p>
        </div>
        <div className="prose">
          <h2>Cum te înscrii</h2>
          <p>
            Sună la <a href={PHONE.href}>{PHONE.label}</a> sau scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <p>
            <Todo>actele necesare și pașii înscrierii</Todo>
          </p>
          <h2>Licența</h2>
          <p>În 2021, licența de funcționare a fost prelungită până în 2025 (seria LF nr. 000624).</p>
          <p>
            <Todo>licența valabilă acum</Todo>
          </p>
        </div>
      </section>
    </>
  )
}
