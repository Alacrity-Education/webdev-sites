import { PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/orchestra-populara-chindia',
  'Orchestra Populară „Chindia”',
  'Orchestra de muzică populară a Centrului Județean de Cultură Dâmbovița: concerte, festivaluri și spectacole la cerere.',
)

export default async function Chindia() {
  const main = await photo(2)
  return (
    <>
      <PageHead
        lead="Muzică populară cu repertoriu din spațiul cultural dâmbovițean, pe scene din județ și din țară."
        title="Orchestra Populară „Chindia”"
      />
      <div className="wrap band prose">
        <figure className="wide">
          <img
            alt={main.alt}
            className="shot"
            height={main.height}
            sizes="(min-width: 1200px) 1184px, 94vw"
            src={main.url}
            srcSet={main.variants!.map((v) => `${v.url} ${v.width}w`).join(', ')}
            width={main.width}
          />
          <figcaption>La Zilele Județului Dâmbovița, iunie 2022. Foto: revista Armonia nr. 11</figcaption>
        </figure>
        <h2>Unde o asculți</h2>
        <p>
          Orchestra are concerte pe tot parcursul anului. În 2022 a cântat, dirijată de Ionuț Dumitrescu, și la Festivalul
          „Rodica Bujor” de la Cândești.
        </p>
        <p>
          <Todo>dirijorul și componența de azi, datele concertelor viitoare</Todo>
        </p>
        <h2>Spectacole la cerere</h2>
        <p>
          Orchestra poate fi invitată la evenimente, contra cost. Scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau sună
          la <a href={PHONE.href}>{PHONE.label}</a>.
        </p>
        <p>
          <Todo>tarifele</Todo>
        </p>
        <p className="more">
          <a href="/evenimente">Vezi evenimentele</a>
        </p>
      </div>
    </>
  )
}
