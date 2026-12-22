import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/ansamblu-mara',
  'Ansamblul Folcloric „Mara”',
  'Ansamblul Folcloric „Mara” din Sighetu Marmației, fondat în 1968 de prof. Gheorghe Petrovai: istoric, premii, repertoriu și înscrieri.',
)

const TOURS = [
  ['1968', 'Polonia'],
  ['1970', 'Zagreb, Iugoslavia'],
  ['1972', 'Serbările Genevei, Elveția'],
  ['1975', 'Ivano-Frankivsk, Ucraina'],
  ['1976', 'Dijon, Franța: „Discul de aur” și „Colierul de argint”'],
  ['1979', 'Festivalul de teatru folcloric Hamilton, Detroit, SUA'],
  ['1991', 'Hamburg, Germania: Premiul „Europa”'],
  ['1999', 'Lefkada, Grecia'],
  ['2000', 'Cernache do Bonjardim, Portugalia'],
  ['2001', 'Pontinia, Italia'],
  ['2002', 'Petina, Italia'],
  ['2003', 'Castrovillari, Italia'],
  ['2004', 'Miranda de Ebro, Spania'],
  ['2008', 'Karditsa, Grecia'],
] as const

export default async function Mara() {
  const [stage, orchestra, dijon, disc] = await Promise.all([3, 4, 5, 6].map(photo))
  return (
    <>
      <PageHead
        lead="Fondat în 1968 de profesorul Gheorghe Petrovai. În noiembrie 2026 a împlinit 58 de ani pe scenă."
        title="Ansamblul Folcloric „Mara”"
      />
      <section className="band">
        <div className="wrap">
          <Pic className="shot banner" eager photo={stage!} />
          <ul className="numbers">
            <li>
              <b>15</b> perechi de dansatori
            </li>
            <li>
              <b>6</b> soliști vocali
            </li>
            <li>
              <b>15</b> instrumentiști și rapsozi populari
            </li>
          </ul>
          <div className="prose">
            <p>
              Repertoriul cuprinde suite de dansuri din Maramureș, Oaș, Lăpuș, Codru, Moldova,
              Someș, Bihor și Făgăraș. Dansurile din zonele vecine au ajutat ansamblul să reprezinte
              România în turnee și concursuri internaționale.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Turnee și premii</h2>
            <dl className="steps years">
              {TOURS.map(([y, what]) => (
                <div key={y}>
                  <dt>{y}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pics">
            <figure>
              <Pic className="shot" photo={dijon!} />
              <figcaption>Ansamblul la Dijon, în 1976.</figcaption>
            </figure>
            <figure>
              <Pic className="shot" photo={disc!} sizes="(min-width: 900px) 560px, 92vw" />
              <figcaption>„Discul de aur” și „Colierul de argint”, Dijon, 1976.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="prose">
            <h2>Artiști care au cântat și au dansat în „Mara”</h2>
            <p>
              Gheorghe Covaci Cioată, Ion și Ștefan Petreuș, Viorel Costin, Titiana Mihali, Anuța și
              Nicolae Tudorovici, Gheorghe Turda, Ion și Gheorghe Florea, Anuța Iusco, Anuța Tite,
              Ileana Matus, Frații Bența, Mihai Chiș, Nițuca Iusco, Nuțu Leordean, Voichița Nemeș,
              Maria și Petru Orza și mulți alții.
            </p>
          </div>
          <Pic className="shot" photo={orchestra!} />
        </div>
      </section>
      <section className="band tint" id="inscriere">
        <div className="wrap split top">
          <div className="prose">
            <h2>Vrei să intri în ansamblu?</h2>
            <p>
              Ansamblul caută dansatori, soliști vocali, instrumentiști și voci pentru grupul vocal.
              La preselecția din 16 octombrie 2026 au fost invitați elevi între 13 și 18 ani.
            </p>
            <p>
              <Todo>data următoarei preselecții</Todo>
            </p>
            <p>
              <a href="/contact">Întreabă la Casa de Cultură</a>
            </p>
          </div>
          <div className="prose">
            <h2>Vezi ansamblul</h2>
            <ul className="rows">
              <li>
                <a href="/festivaluri/folclor-mara">Festivalul Internațional de Folclor „Mara”</a>
              </li>
              <li>
                <a href="/evenimente/ansamblul-mara-58-de-ani">Spectacolul aniversar, 58 de ani</a>
              </li>
              <li>
                <Ext href={`${OFFICIAL}/ansamblu-mara`}>Galeria foto de pe site-ul oficial</Ext>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
