import { Docs, Ext, PageHead } from '@/site/components/ui'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cercetare/pasi-prin-timp',
  'Pași prin timp',
  'Proiect de revitalizare și promovare a culturii tradiționale în rândul tinerilor, cofinanțat de AFCN, iulie–octombrie 2024.',
)
const d = (label: string, slug: string, note?: string) => ({ label, href: `${OFFICIAL}/${slug}/`, note })

export default function Page() {
  return (
    <>
      <PageHead lead="Cultura tradițională, mai aproape de tineri. Proiect din 2024." title="Pași prin timp" />
      <div className="wrap band with-side">
        <div className="prose">
          <h2>Ce a cuprins</h2>
          <Docs
            items={[
              d('Ateliere de cântec popular, muzică instrumentală și joc popular', 'ateliere-de-invatare-a-cantecului-si-jocului-traditional'),
              d('Expoziția „Satul văzut prin ochii elevilor”', 'expozitie-arta-plastica-satul-privit-prin-ochii-elevilor', 'Artă plastică'),
              d('O zi în satul tradițional, Orman', 'o-zi-in-satul-traditional-orman', 'Obiceiuri și gastronomie locală, o întâlnire între păstrătorii de tradiție și tineri'),
              d('Cultura tradițională în grădinițe clujene', 'pasi-prin-timp-cultura-traditionala-in-gradinitele-clujene', 'Ateliere de joc și cântec, cărți de colorat inspirate din viața satului'),
            ]}
          />
          <h2>Unde au fost prezentate rezultatele</h2>
          <Docs
            items={[
              d('Ziua satului românesc', 'sarbatoarea-satului-romanesc', '29 septembrie 2024, Parcul Etnografic „Romulus Vuia”, Cluj-⁠Napoca'),
              d('Festivalul Jocului Tradițional', 'festivalul-jocului-traditional-din-judetul-cluj', '29 octombrie 2024, Casa de Cultură a Studenților, Cluj-⁠Napoca'),
            ]}
          />
          <p className="more">
            <Ext href={`${OFFICIAL}/pasi-prin-timp/`}>Pagina oficială a proiectului</Ext>
          </p>
        </div>
        <aside>
          <h2>Pe scurt</h2>
          <dl className="facts stack">
            <dt>Perioada</dt>
            <dd>iulie–octombrie 2024</dd>
            <dt>Cofinanțare</dt>
            <dd>Administrația Fondului Cultural Național (AFCN)</dd>
          </dl>
        </aside>
      </div>
    </>
  )
}
