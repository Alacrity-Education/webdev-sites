import { Ext, Facts, PageHead, Todo } from '@/site/components/ui'
import { ADDRESS, CUI, EMAIL, LIBRARY_EMAIL, map, OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Telefon 0262 311 581, e-mail și adrese pentru Centrul Cultural Sighetu Marmației, Casa de Cultură, Școala de Artă și Biblioteca Municipală.',
)

const Mail = ({ to, subject }: { to: string; subject?: string }) => (
  <a
    className="break"
    href={`mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}
  >
    {to}
  </a>
)

const PLACES = [
  {
    href: '/casa-de-cultura',
    name: 'Casa de Cultură Municipală',
    head: 'Mihai Chiș',
    address: `${ADDRESS}`,
    q: 'Piața Libertății 24A',
    mail: EMAIL,
    subject: 'Pentru Casa de Cultură',
  },
  {
    href: '/scoala-de-arta',
    name: 'Școala de Artă „Gheorghe Chivu”',
    head: 'prof. Ioan Dunca',
    note: 'Numele este cel din fișa de taxe din 2 octombrie 2026. Pagina oficială de contact o indică pe Cristina Kovy. De confirmat.',
    address: 'Str. Traian nr. 1-3, etajul 1',
    q: 'Strada Traian 1-3',
    mail: EMAIL,
    subject: 'Pentru Școala de Artă',
  },
  {
    href: '/biblioteca-municipala',
    name: 'Biblioteca Municipală „Laurențiu Ulici”',
    head: 'Diana Iancu',
    address: 'Str. Bogdan Vodă nr. 118',
    q: 'Strada Bogdan Vodă 118',
    mail: LIBRARY_EMAIL,
  },
]

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="band">
        <div className="wrap">
          <h2>Centrul Cultural Sighetu Marmației</h2>
          <Facts
            big
            rows={[
              ['Telefon', <a href={PHONE.href}>{PHONE.label}</a>],
              [
                'E-mail',
                <>
                  <Mail to={EMAIL} />
                  <span className="source">
                    Fișa de taxe a Școlii de Artă, 2 octombrie 2026, dă și adresa{' '}
                    <Mail to="centrulculturalsighet@yahoo.com" />.
                  </span>
                </>,
              ],
              [
                'Adresă',
                <>
                  {ADDRESS}, Sighetu Marmației, județul Maramureș
                  <br />
                  <Ext href={map('Piața Libertății 24A')}>Vezi pe hartă</Ext>
                </>,
              ],
              [
                'Secretariat',
                <>
                  luni–joi, 9.00–12.00 și 13.00–15.30, pentru taxele Școlii de Artă și cereri
                  <br />
                  <Todo>programul general cu publicul</Todo>
                </>,
              ],
              ['Manager', 'Ileana Matus'],
              ['CUI', CUI],
            ]}
          />
          <p className="more">
            <Ext href={`${OFFICIAL}/contact`}>Formularul de contact de pe site-ul oficial</Ext>
          </p>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Departamente</h2>
          <div className="cols">
            {PLACES.map((p) => (
              <div key={p.href}>
                <h3>
                  <a href={p.href}>{p.name}</a>
                </h3>
                <p>
                  {p.address}
                  <br />
                  <Ext href={map(p.q)}>Vezi pe hartă</Ext>
                </p>
                <p>
                  Șef serviciu: {p.head}
                  {p.note && <span className="source">{p.note}</span>}
                </p>
                <p>
                  <Mail subject={p.subject} to={p.mail} />
                </p>
              </div>
            ))}
          </div>
          <p>Toate departamentele răspund la același număr de telefon.</p>
        </div>
      </section>
    </>
  )
}
