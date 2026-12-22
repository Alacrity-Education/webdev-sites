import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, CUI, EMAIL, FEES_DOC, map, OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/scoala-de-arta',
  'Școala de Artă „Gheorghe Chivu”',
  'Cursuri, taxe 2026–2027, înscriere și profesori la Școala de Artă „Gheorghe Chivu” din Sighetu Marmației, str. Traian nr. 1-3.',
)

const COURSES = [
  [
    'Muzică',
    'canto muzică populară, canto muzică ușoară, vioară, pian, orgă, orgă populară, chitară, tobe, saxofon, saxofon sopran, clarinet, taragot, acordeon, fluier, ansamblu coral, ansamblu instrumental tradițional (ceteră, zongoră, dobă)',
  ],
  [
    'Dans',
    'coregrafie, dans clasic, dans modern, dans sportiv, dans popular, dans de societate, vals, tango, cha-cha, jive, salsa, bachata, show dance',
  ],
  ['Arte vizuale', 'pictură, desen, iconografie, artă populară, artă foto, design vestimentar'],
  ['Teatru', 'actorie-teatru'],
] as const

const FEES = [
  ['Saxofon', '1000', '750'],
  ['Chitară, canto muzică ușoară, percuție', '1000', '750'],
  ['Vioară', '1000', '750'],
  ['Pian, orgă, instrumente tradiționale', '1000', '750'],
  ['Canto muzică populară', '1000', '750'],
  ['Inițiere sau studiu muzică, grup restrâns', '800', '600'],
  ['Arte plastice', '800', '600'],
  ['Iconografie', '800', '600'],
  ['Artă populară', '750', '570'],
  ['Coregrafie, plată integrală', '700', null],
  ['Coregrafie, plată în două rate', '850', null],
  ['Coregrafie, performanță', '650', null],
] as const

const TEACHERS = [
  ['Artă populară', 'Pălăguța Bârlea'],
  ['Canto muzică ușoară, chitară, percuție', 'Mihai Lumei'],
  ['Canto muzică populară', 'Marius Iusco'],
  ['Ansamblu instrumental tradițional', 'Florin Filimon'],
  ['Coregrafie', 'Gabor Laszlo Kövy'],
  ['Iconografie', 'Irina Szemkovics'],
  ['Pictură', 'Robert Zolopcsuk'],
  ['Pian', 'Dezideriu Serator'],
  ['Saxofon', 'Viorel Bledea'],
  ['Vioară', 'Ioan Dunca'],
] as const

const HISTORY = [
  [
    '1867',
    'Pe 1 mai se deschide Școala Locală de Muzică, prima formă de învățământ artistic din Sighet.',
  ],
  [
    '1948',
    'Școala devine Conservator Popular de Muzică. Primul director este prof. Petre Dreab, urmat de Ludovic Bruckstein.',
  ],
  [
    '1952',
    'Primește numele de Școala Populară de Artă, cu secții de muzică, arte plastice, coregrafie și artă dramatică.',
  ],
  ['1989', 'Ia numele pictorului Gheorghe Chivu, fost profesor al școlii.'],
  ['2013', 'Se unește cu Biblioteca Municipală și cu Casa de Cultură în Centrul Cultural.'],
  ['2017', 'Se mută din Palatul Culturii, în mare parte în clădirea fostului Restaurant Zimbru.'],
] as const

export default async function School() {
  const [icons, paintings] = await Promise.all([photo(9), photo(8)])
  return (
    <>
      <PageHead
        lead="Muzică, dans, arte vizuale și artă populară, într-⁠o școală care își are începutul în 1867."
        title="Școala de Artă „Gheorghe Chivu”"
      >
        <ul className="jump">
          <li>
            <a href="#cursuri">Cursuri</a>
          </li>
          <li>
            <a href="#taxe">Taxe</a>
          </li>
          <li>
            <a href="#inscriere">Înscriere</a>
          </li>
          <li>
            <a href="#profesori">Profesori</a>
          </li>
          <li>
            <a href="#istoric">Istoric</a>
          </li>
        </ul>
      </PageHead>
      <section className="band" id="cursuri">
        <div className="wrap split top">
          <div>
            <h2>Cursuri 2026–2027</h2>
            <dl className="steps narrow">
              {COURSES.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Pic className="shot" eager photo={icons} />
            <Facts
              rows={[
                [
                  'Adresă',
                  <>
                    Str. Traian nr. 1-3, etajul 1
                    <br />
                    <Ext href={map('Strada Traian 1-3')}>Vezi pe hartă</Ext>
                  </>,
                ],
                ['Telefon', <a href={PHONE.href}>{PHONE.label}</a>],
                [
                  'E-mail',
                  <a className="break" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>,
                ],
                ['Șef serviciu', 'prof. Ioan Dunca'],
                ['Orar', <Todo>orarul cursurilor</Todo>],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="band tint" id="taxe">
        <div className="wrap split top">
          <div>
            <h2>Taxe școlare 2026–2027</h2>
            <table>
              <thead>
                <tr>
                  <th scope="col">Disciplina</th>
                  <th scope="col">Taxa</th>
                  <th scope="col">Cu reducere 25%</th>
                </tr>
              </thead>
              <tbody>
                {FEES.map(([k, v, r]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v} lei</td>
                    <td>{r ? `${r} lei` : '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="more">
              <Ext href={FEES_DOC}>Documentul oficial, 2 octombrie 2026</Ext>
            </p>
          </div>
          <div className="prose">
            <h3>Când se plătește</h3>
            <p>
              Integral sau în două rate: prima până pe 30 noiembrie 2026, a doua până pe{' '}
              <strong>28 februarie 2027</strong>.
            </p>
            <h3>Cine are reducere</h3>
            <p>
              Frații și alți membri ai aceleiași familii care urmează cursurile școlii. Cererile de
              reducere sau de scutire s-⁠au depus până pe 16 noiembrie 2026.
            </p>
            <h3>Unde se plătește</h3>
            <p>
              La secretariat, {ADDRESS}, <strong>luni–joi, 9.00–12.00 și 13.00–15.30</strong>. Este
              programul pentru taxe și cereri.
            </p>
            <p>
              Prin transfer, în contul{' '}
              <strong className="iban">RO93 TREZ 4372 1G36 5000 XXXX</strong>, CUI {CUI}. Literele X
              fac parte din cont. La detalii se trec numele, domiciliul și CNP-ul elevului,
              disciplina, numele profesorului și perioada.
            </p>
            <h3>Diploma</h3>
            <p>
              Se eliberează în 10 zile lucrătoare de la depunerea dosarului: cerere, copie după
              C.I., două poze tip buletin și taxa de 50 de lei.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="inscriere">
        <div className="wrap split top">
          <div>
            <h2>Cum te înscrii</h2>
            <p>
              Înscrierile se fac în septembrie, la sediul Centrului Cultural, {ADDRESS}. Așa a
              decurs înscrierea pentru 2026–2027:
            </p>
            <dl className="steps">
              <div>
                <dt>7–23 septembrie</dt>
                <dd>Înscrieri, cu o copie după actul de identitate și taxa de 50 de lei</dd>
              </div>
              <div>
                <dt>24–25 septembrie</dt>
                <dd>Verificarea aptitudinilor</dd>
              </div>
              <div>
                <dt>29 septembrie</dt>
                <dd>Afișarea rezultatelor</dd>
              </div>
            </dl>
            <p>
              <Todo>perioada de înscriere pentru 2027–2028</Todo>
            </p>
          </div>
          <div>
            <h2>Cursul de dans</h2>
            <p>
              Pe 16 octombrie 2026 școala a anunțat că înscrierile la dans sunt deschise, în limita
              locurilor. Întreabă la telefon <a href={PHONE.href}>{PHONE.label}</a> dacă mai sunt
              locuri.
            </p>
            <p>
              <Ext
                href={`${OFFICIAL}/evenimente/danseaza-ti-visul-lasa-ritmul-sa-ti-spuna-povestea-inscrieri-la-cursurile-de-dans`}
              >
                Anunțul oficial
              </Ext>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint" id="profesori">
        <div className="wrap">
          <h2>Profesori</h2>
          <dl className="people">
            {TEACHERS.map(([k, v]) => (
              <div key={k}>
                <dt>{v}</dt>
                <dd>{k}</dd>
              </div>
            ))}
          </dl>
          <p>
            La concertul din decembrie 2026 elevii au fost pregătiți și de prof. Cornel Costiuc.{' '}
            <Todo>catedra prof. Cornel Costiuc</Todo>
          </p>
        </div>
      </section>

      <section className="band" id="istoric">
        <div className="wrap split top">
          <div>
            <h2>Istoric</h2>
            <dl className="steps years">
              {HISTORY.map(([y, what]) => (
                <div key={y}>
                  <dt>{y}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <p className="more">
              <Ext href={`${OFFICIAL}/scoala-de-arta`}>Istoricul întreg, pe site-ul oficial</Ext>
            </p>
          </div>
          <figure>
            <Pic className="shot" photo={paintings} />
            <figcaption>
              Expoziția{' '}
              <a href="/evenimente/concursul-gheorghe-chivu-2026">Concursului „Gheorghe Chivu”</a>,
              decembrie 2026.
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
