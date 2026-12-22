import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, EMAIL, map, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/casa-de-cultura',
  'Casa de Cultură Municipală',
  'Casa de Cultură din Sighetu Marmației: sala de spectacole, Secția de Teatru, festivaluri și istoricul instituției din 1954.',
)

export default async function House() {
  const hall = await photo(10)
  return (
    <>
      <PageHead
        lead="Serviciul Centrului Cultural care ține scena orașului: spectacole, concursuri, teatru și festivaluri."
        title="Casa de Cultură Municipală"
      />
      <section className="band">
        <div className="wrap split">
          <figure>
            <Pic className="shot" eager photo={hall} sizes="(min-width: 900px) 560px, 92vw" />
            <figcaption>Sala de spectacole, la „Armonii de toamnă”, octombrie 2026.</figcaption>
          </figure>
          <Facts
            rows={[
              [
                'Adresă',
                <>
                  {ADDRESS} (fosta Casă a Armatei)
                  <br />
                  <Ext href={map('Piața Libertății 24A')}>Vezi pe hartă</Ext>
                </>,
              ],
              ['Telefon', <a href={PHONE.href}>{PHONE.label}</a>],
              [
                'E-mail',
                <a className="break" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>,
              ],
              ['Șef serviciu', 'Mihai Chiș'],
              ['Sala', <Todo>numărul de locuri și condițiile de închiriere</Todo>],
            ]}
          />
        </div>
      </section>
      <section className="band tint" id="teatru">
        <div className="wrap split top">
          <div className="prose">
            <h2>Secția de Teatru</h2>
            <p>
              Primește elevi pasionați de teatru, scenă și interpretare. Nu este nevoie de
              experiență: ajung curiozitatea, seriozitatea și dorința de a participa. Înscrierile au
              fost anunțate pe 2 octombrie 2026.
            </p>
            <p>
              Cel mai recent spectacol,{' '}
              <a href="/evenimente/marturii-din-inchisori">„Mărturii din închisori”</a>, s-⁠a jucat
              la Memorialul Sighet.
            </p>
            <p>
              <Todo>orarul repetițiilor</Todo>
            </p>
          </div>
          <div>
            <h2>Festivaluri și concursuri</h2>
            <ul className="rows">
              <li>
                <a href="/festivaluri/marmatia">
                  Festivalul de Datini și Obiceiuri de Iarnă „Marmația”
                </a>
              </li>
              <li>
                <a href="/festivaluri/pasti-in-maramures">Paști în Maramureș</a>
              </li>
              <li>
                <a href="/festivaluri/poveste-de-craciun">Poveste de Crăciun</a>
              </li>
              <li>
                <a href="/evenimente/concursul-viorel-costin-2026">
                  Concursul Internațional „Viorel Costin”
                </a>
              </li>
              <li>
                <a href="/evenimente/cantecul-neamului-2026">
                  Festivalul-Concurs Național „Cântecul Neamului”
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="band" id="istoric">
        <div className="wrap prose">
          <h2>Istoric</h2>
          <p>
            Casa de Cultură a fost înființată în toamna anului 1954, când Palatul Culturii a devenit
            sediul ei. La parter erau atunci o tipografie și redacția revistei „Viața Liberă”.
          </p>
          <p>
            Din anii ’60–’70 aici au activat o orchestră simfonică, un cor mixt, teatrul popular
            „Liviu Rebreanu”, un teatru de păpuși,{' '}
            <a href="/ansamblu-mara">Ansamblul Folcloric „Mara”</a>, cenaclurile literare „George
            Coșbuc” și „Alexandru Ivasiuc” și „Universitatea populară”, cu zeci de cursuri.
            Formațiile au câștigat premii la concursuri naționale și internaționale.
          </p>
          <p>
            Sediul a fost reorganizat de mai multe ori și a primit o nouă sală de spectacole,
            „Studio – Viorel Costin”.
          </p>
          <p>
            Dintre manifestările de dinainte de 1989, două au continuat fără întrerupere: Festivalul
            de poezie și Festivalul de datini și obiceiuri de iarnă. În 2013 Casa de Cultură a
            devenit parte a Centrului Cultural, care s-⁠a mutat din Palatul Culturii în 2017.
          </p>
          <h3>Directori</h3>
          <p>
            Alexandru Ruja, Ioan Berciu, Vasile Batin, Teodor Ciplea, Gheorghe Petrovai, Ioan Dunca,
            Ioan Dorel Todea, Ioan Ardeleanu Pruncu, Spiridon Pralea, Felicia Ardelean, Octavian
            Postolache și Vasile Muste.
          </p>
        </div>
      </section>
    </>
  )
}
