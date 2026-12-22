import { Ext, Fig, PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ARMONIA_2022, LIB, SCHOOL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/istoric',
  'Istoric',
  'Centrul Județean de Cultură Dâmbovița, înființat în 2010, a reunit școala de arte, orchestrele și centrul de tradiții.',
)

export default async function History() {
  const building = await photo(11)
  return (
    <>
      <PageHead
        lead="O instituție publică de cultură înființată în 2010, sub autoritatea Consiliului Județean Dâmbovița."
        title="Istoric"
      />
      <div className="wrap band split top">
        <div className="prose">
          <h2>Patru instituții într-una</h2>
          <p>
            Centrul a fost înființat prin Hotărârea Consiliului Județean Dâmbovița nr. 64 din 26 martie 2010. A preluat
            integral patrimoniul:
          </p>
          <ul className="plain">
            <li>Centrului pentru Conservarea și Promovarea Culturii Tradiționale Dâmbovița;</li>
            <li>
              Școlii Populare de Arte și Meserii „Octav Enigărescu”, azi <a href={SCHOOL}>Școala Populară de Arte</a>;
            </li>
            <li>
              <a href="/orchestra-populara-chindia">Orchestrei „Chindia”</a>;
            </li>
            <li>
              Filarmonicii „Muntenia”, azi <a href="/orchestra-simfonica-muntenia">Orchestra Simfonică „Muntenia”</a>.
            </li>
          </ul>
          <p>
            <Todo>istoricul fiecărei instituții înainte de 2010 și al clădirii</Todo>
          </p>
          <h2>Misiunea</h2>
          <p>
            Regulamentul centrului o definește astfel: „promovarea valorilor culturale, prezervarea patrimoniului cultural
            material și imaterial și sprijinirea creației în context regional și național”.
          </p>
          <p>Centrul se finanțează din venituri proprii și din bugetul județului.</p>
          <ul className="rows">
            <li>
              <Ext href={`${LIB}/ROF-CJCD-2024-mazb9hzo.pdf`}>Regulamentul de organizare și funcționare, 2024</Ext>
              <span className="note">misiunea: articolul 5; patrimoniul preluat: articolul 32</span>
            </li>
            <li>
              <Ext href={`${LIB}/HOTARARE-PROGRAM-MINIMAL-mazbfjod.pdf`}>Hotărârea care citează actul de înființare</Ext>
            </li>
          </ul>
        </div>
        <Fig photo={building}>
          Curtea instituției, Str. Al. Ioan Cuza nr. 15, la concertul „Classic Summer” din 29 iulie 2022. Foto:{' '}
          <Ext href={ARMONIA_2022}>revista Armonia nr. 11</Ext>
        </Fig>
      </div>
    </>
  )
}
