import { ChurchCard, Ext, PageHead } from '@/site/components/ui'
import { churches } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cercetare/biserici-de-lemn',
  'Biserici de lemn clujene',
  'Scurte prezentări ale bisericilor de lemn din județul Cluj: istoric, arhitectură, pictură, patrimoniu și stare de conservare.',
)

export default async function Churches() {
  const ch = await churches()
  return (
    <>
      <PageHead
        lead="Prezentări din proiectul de cercetare „Biserici de lemn din patrimoniul județului Cluj”, realizat cu Radio Renașterea."
        title="Biserici de lemn clujene"
      />
      <div className="wrap band">
        <div className="prose">
          <p>
            În patrimoniul județului se găsesc 77 de biserici de lemn vechi, aflate pe Lista Monumentelor Istorice. Cele
            mai vechi datează din secolul al XVII-lea, iar majoritatea au fost ridicate în secolul următor. Biserica de
            lemn a fost, secole la rând, cel mai important edificiu al satului.
          </p>
          <p>
            <Ext href={`${OFFICIAL}/biserici-de-lemn-monument-istoric-din-judetul-cluj/`}>
              Pliantul despre bisericile de lemn monument istoric
            </Ext>
          </p>
        </div>
        <ul className="churches">
          {ch.map((c) => (
            <ChurchCard c={c} key={c.sat} level={2} />
          ))}
        </ul>
        <p className="note end">Fotografii: Nicu Cherciu, pe site-⁠ul oficial. Fiecare titlu duce la articolul complet.</p>
      </div>
    </>
  )
}
