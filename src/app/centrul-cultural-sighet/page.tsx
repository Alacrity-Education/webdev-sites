import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/centrul-cultural-sighet',
  'Despre Centrul Cultural',
  'Centrul Cultural Sighetu Marmației, înființat în 2013, reunește Casa de Cultură, Școala de Artă „Gheorghe Chivu” și Biblioteca „Laurențiu Ulici”.',
)

const SERVICES = [
  [
    '/casa-de-cultura',
    'Casa de Cultură',
    'Serviciul cultură, informare, artistic. Aici activează și Ansamblul Folcloric „Mara”.',
  ],
  [
    '/scoala-de-arta',
    'Școala de Artă „Gheorghe Chivu”',
    'Serviciul de formare și perfecționare în domeniul culturii și artei.',
  ],
  [
    '/biblioteca-municipala',
    'Biblioteca Municipală „Laurențiu Ulici”',
    'Serviciul de difuzare a cărții prin împrumut, informare și documentare.',
  ],
] as const

export default async function About() {
  const [manager, singers] = await Promise.all([photo(7), photo(22)])
  return (
    <>
      <PageHead
        lead="Instituția publică de cultură a orașului, înființată la 1 martie 2013."
        title="Despre Centrul Cultural"
      />
      <section className="band">
        <div className="wrap split top">
          <div className="prose">
            <h2>Cine suntem</h2>
            <p>
              Centrul Cultural are personalitate juridică, este finanțat din venituri proprii și din
              bugetul local și funcționează sub autoritatea Consiliului Local Sighetu Marmației.
            </p>
            <p>
              Organizează evenimente care promovează cultura și arta locală, națională și
              universală. Lucrează pentru păstrarea tradițiilor din Maramureșul voievodal și pentru
              creația de azi în muzică, dans, teatru, artă plastică și literatură.
            </p>
            <p>
              Orașul este multietnic, iar Centrul Cultural este deschis tuturor comunităților:
              concerte, spectacole, teatru, simpozioane și expoziții, pentru public de la preșcolari
              la pensionari și pentru cetățenii maghiari, ucraineni și evrei.
            </p>
          </div>
          <Pic className="shot" photo={singers} />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Trei servicii, o singură instituție</h2>
          <ul className="fests three">
            {SERVICES.map(([href, name, what]) => (
              <li key={href}>
                <a href={href}>
                  <h3>{name}</h3>
                  <span>{what}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band" id="conducere">
        <div className="wrap person">
          <Pic eager={false} photo={manager} />
          <div className="prose">
            <h2>Ileana Matus, manager</h2>
            <p>Conduce Centrul Cultural din 2022.</p>
            <h3>Managerii de până acum</h3>
            <ul className="plain">
              <li>Dan Pralea, 2013–2016</li>
              <li>prof. dr. Ioan Dorel Todea, 2017–2020</li>
              <li>prof. Ioan Tivadar, 2020–2022</li>
            </ul>
            <p>
              <a href="/documente#organizare">Organigrama, statul de funcții și alte documente</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
