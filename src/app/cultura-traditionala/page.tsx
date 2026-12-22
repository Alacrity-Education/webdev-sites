import { Fig, PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cultura-traditionala',
  'Compartiment Cultură Tradițională',
  'Meșteșuguri, obiceiuri și folclor din Dâmbovița: cercetare, târguri de meșteri și tabere de creație.',
)

export default async function Tradition() {
  const [plates, clay] = await Promise.all([9, 12].map(photo))
  return (
    <>
      <PageHead
        lead="Cercetează, păstrează și promovează meșteșugurile, obiceiurile și folclorul din Dâmbovița."
        title="Compartiment Cultură Tradițională"
      />
      <div className="wrap band split top">
        <div className="prose">
          <h2>Ce face</h2>
          <ul className="plain">
            <li>culege folclor literar, muzical și coregrafic din localitățile județului;</li>
            <li>ține banca de date a culturii populare și editează lucrări de specialitate;</li>
            <li>identifică și sprijină meșterii populari dâmbovițeni;</li>
            <li>susține învățarea meseriilor tradiționale: olărit, cusut, țesut, împletituri, cioplit.</li>
          </ul>
          <h2>Evenimente</h2>
          <p>În programul pe 2025 au fost prevăzute:</p>
          <dl className="pairs">
            <div>
              <dt>Martie</dt>
              <dd>De Mărțișor</dd>
            </div>
            <div>
              <dt>Aprilie</dt>
              <dd>Vinerea Floriilor</dd>
            </div>
            <div>
              <dt>Iunie și septembrie</dt>
              <dd>Târgul Meșterilor Populari</dd>
            </div>
            <div>
              <dt>Iulie</dt>
              <dd>Tabăra de creație „O vară de poveste”</dd>
            </div>
            <div>
              <dt>Octombrie</dt>
              <dd>Tabăra de creație „Toamna la Chindie”</dd>
            </div>
            <div>
              <dt>Decembrie</dt>
              <dd>„Noi suntem români”, concertul de colinde și Festivalul colindelor de la Moroeni</dd>
            </div>
          </dl>
          <p>
            <Todo>datele din 2027, înscrierea meșterilor la târg și a copiilor în tabere</Todo>
          </p>
          <p>
            Întrebări: <a href={PHONE.href}>{PHONE.label}</a>
          </p>
        </div>
        <div className="prose">
          <Fig photo={plates!}>
            Ceramică la Târgul Meșterilor Populari, Parcul Chindia, septembrie 2022. Foto: revista Armonia nr. 11
          </Fig>
          <Fig photo={clay!}>Atelier de olărit în tabăra „O vară de poveste”, iulie 2022. Foto: revista Armonia nr. 11</Fig>
        </div>
      </div>
    </>
  )
}
