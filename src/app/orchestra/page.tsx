import { EventCard } from '@/site/components/Events'
import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { events, photos } from '@/site/content'
import { CHECKED, OFFICIAL } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/orchestra',
  'Orchestra „Cununa Transilvană”',
  'Orchestra profesionistă a Centrului „Tradiții Clujene”: istoric din 1957 până astăzi, dirijor, discografie și spectacole.',
)

/** As listed on the orchestra's official page. */
const MEMBERS = [
  ['Tudor Căucean', 'dirijor, vioară'],
  ['Ioan Baciu', 'contrabas'],
  ['Claudiu-Constantin Cotîrlă', 'vioară'],
  ['Laurențiu-Dorin Țiple', 'braci'],
  ['Veronica-Claudia Costantin', 'vioară'],
  ['Sebastian-Ciprian Istrate', 'vioară'],
  ['Sergiu Ghimpu', 'acordeon'],
  ['Andrei Cătălin Oșan', 'taragot, clarinet, fluier, caval, saxofon'],
  ['Pusztai Aladar', 'chitară, țambal'],
  ['Mariana Morcan', 'solistă vocală'],
]

export default async function Orchestra() {
  const [pics, all] = [await photos(), await events()]
  const played = all.filter((e) => e.body.concat(e.intro).some((t) => t.includes('Cununa Transilvană'))).slice(0, 4)
  return (
    <>
      <PageHead lead="Orchestra profesionistă a Centrului, pe scenă din 1957." title="Orchestra „Cununa Transilvană”" />
      <section className="wrap band split">
        <Pic className="shot" eager photo={pics.orchestra} />
        <div>
          <h2>Astăzi</h2>
          <p>
            Dirijor este Tudor Căucean. Orchestra acompaniază spectacolele Centrului în Cluj-⁠Napoca și în satele
            județului, cu folclor, romanțe, pricesne și muzică cultă.
          </p>
          <p>Păstrează și valorifică folclorul muzical clujean și îndrumă interpreții la început de drum.</p>
          <p>
            <a href="#componenta">Componența orchestrei</a>
          </p>
        </div>
      </section>
      <section className="wrap band no-top" id="componenta">
        <h2>Componență</h2>
        <dl className="steps names">
          {MEMBERS.map(([name, role]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{role}</dd>
            </div>
          ))}
        </dl>
        <p className="note">Lista de pe pagina oficială a orchestrei, citită pe {formatDate(CHECKED)}.</p>
        <p>
          <Todo>confirmarea listei, după concursul din noiembrie 2026 pentru postul de taragotist</Todo>
        </p>
      </section>
      <section className="tint band">
        <div className="wrap">
          <h2>Istoric</h2>
          <dl className="steps">
            <div>
              <dt>1957</dt>
              <dd>
                Pe lângă Filarmonica de Stat din Cluj se constituie Orchestra de muzică populară, cu peste 20 de
                salariați, condusă de dirijorul Ilie Tetrade. Printre soliștii vocali: Dumitru Sopon și Maria Marcu.
              </dd>
            </div>
            <div>
              <dt>1996</dt>
              <dd>Ovidiu Barteș devine dirijor.</dd>
            </div>
            <div>
              <dt>2004</dt>
              <dd>La 1 ianuarie, orchestra trece de la Filarmonica „Transilvania” la Centru. Urmează gale, concerte de romanțe și primele ediții ale festivalului de voci bărbătești „Ion Cristoreanu”.</dd>
            </div>
            <div>
              <dt>2021</dt>
              <dd>
                Apare albumul{' '}
                <Ext href={`${OFFICIAL}/cununa-transilvana-folclor-muzical-din-judetul-cluj/`}>
                  „Cununa Transilvană. Folclor muzical din județul Cluj”
                </Ext>
                , cu melodii românești, maghiare, rome și evreiești.
              </dd>
            </div>
            <div>
              <dt>2022</dt>
              <dd>Pe 20 octombrie, un spectacol la Auditorium Maximum marchează 65 de ani de activitate.</dd>
            </div>
          </dl>
          <p className="more">
            <Ext href={`${OFFICIAL}/istoric-orchestra/`}>Cronologia completă, cu afișe</Ext>
          </p>
        </div>
      </section>
      <section className="wrap band">
        <h2>Spectacole din 2026</h2>
        <ul className="cards">
          {played.map((e) => (
            <EventCard e={e} key={e.slug} />
          ))}
        </ul>
        <p className="more">
          <a href="/evenimente">Toate evenimentele</a>
        </p>
      </section>
    </>
  )
}
