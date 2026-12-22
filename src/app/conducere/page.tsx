import { Ext, PageHead, Todo } from '@/site/components/ui'
import { LIB, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/conducere',
  'Conducere',
  'Managerul și conducerea Centrului Județean de Cultură Dâmbovița și cum este organizată instituția.',
)

export default function Leadership() {
  return (
    <>
      <PageHead lead="Cine conduce centrul și cum este organizat." title="Conducere" />
      <div className="wrap band docs">
        <section>
          <h2>Persoane</h2>
          <dl className="pairs">
            <div>
              <dt>Manager</dt>
              <dd>Florian-Dan Georgescu</dd>
            </div>
            <div>
              <dt>Director adjunct</dt>
              <dd>Ionuț Dumitrescu</dd>
            </div>
            <div>
              <dt>Director economic</dt>
              <dd>Steliana Emilia Bocin</dd>
            </div>
            <div>
              <dt>Șefi de serviciu</dt>
              <dd>
                Monica Maria Haram și Mariana Adriana Ion <Todo>ce serviciu conduce fiecare</Todo>
              </dd>
            </div>
          </dl>
          <p className="note">
            Funcțiile sunt cele din declarațiile de interese și din documentele semnate în 2026.
          </p>
        </section>
        <section>
          <h2>Cum este organizat centrul</h2>
          <dl className="pairs">
            <div>
              <dt>Managerul</dt>
              <dd>
                conduce instituția și este sprijinit de două organisme consultative: Consiliul
                Administrativ și Consiliul de Specialitate
              </dd>
            </div>
            <div>
              <dt>Directorul adjunct</dt>
              <dd>
                coordonează{' '}
                <a href="/scoala-populara-de-arte">Școala Populară de Arte „Octav Enigărescu”</a> și{' '}
                <a href="/orchestra-simfonica-muntenia">Orchestra Simfonică „Muntenia”</a>
              </dd>
            </div>
            <div>
              <dt>Conservarea și Promovarea Culturii Tradiționale</dt>
              <dd>
                serviciu cu două compartimente:{' '}
                <a href="/cultura-traditionala">cercetarea și promovarea tradițiilor</a> și{' '}
                <a href="/orchestra-populara-chindia">Orchestra Populară „Chindia”</a>
              </dd>
            </div>
            <div>
              <dt>Comunicare, Strategii și Asistență în Teritoriu</dt>
              <dd>
                serviciu cu trei compartimente:{' '}
                <a href="/comunicare-strategii">comunicare, strategii</a> și administrativ
              </dd>
            </div>
            <div>
              <dt>Alte compartimente</dt>
              <dd>Financiar, Contabilitate, Achiziții; Juridic, Resurse Umane, Secretariat</dd>
            </div>
          </dl>
          <ul className="rows" style={{ marginTop: '1.5rem' }}>
            <li>
              <Ext href={`${LIB}/ORGANIGRAMA-mazca59p.jpg`}>Organigrama, 2024</Ext>
            </li>
            <li>
              <Ext href={`${LIB}/ROF-CJCD-2024-mazb9hzo.pdf`}>
                Regulamentul de organizare și funcționare, 2024
              </Ext>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/declaratii-de-avere-si-interese`}>
                Declarațiile de avere și interese
              </Ext>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}
