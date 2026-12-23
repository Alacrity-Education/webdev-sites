import { nb, PageHead, Rows } from '@/components/Bits'
import { type Lang, url } from '@/site/pages'

export function Certificates({ l }: { l: Lang }) {
  const ro = l === 'ro'
  const cert = (approval: string, first: string, scope: string) => (
    <Rows rows={[
      [ro ? 'Valabilitate' : 'Validity', ro ? <>{nb('18 mai 2023')} – {nb('30 mai 2026')}</> : <>{nb('18 May 2023')} – {nb('30 May 2026')}</>],
      [ro ? 'Prima certificare' : 'First approval', first],
      [ro ? 'Număr de aprobare' : 'Approval number', approval],
      [ro ? 'Emitent' : 'Issued by', 'LRQA'],
      [ro ? 'Domeniu' : 'Scope', scope],
    ]} />
  )
  return (
    <>
      <PageHead title={ro ? 'Certificate' : 'Certificates'} lead={ro ? <>Sistemele de management ale companiei au fost certificate de LRQA. Pentru certificatele în vigoare, <a href={url('contact', l)}>scrieți-⁠ne</a>.</> : <>The company’s management systems were certified by LRQA. For the certificates now in force, please <a href={url('contact', l)}>write to us</a>.</>} />
      <div className="wrap tail split">
        <section>
          <h2>{nb('ISO 9001:2015')}</h2>
          {cert('ISO 9001 – 00025365', ro ? '18 mai 2014' : '18 May 2014', ro ? 'Operator portuar. Terminal RO-RO și mărfuri generale.' : 'Port operator. RO-RO terminal and general goods.')}
        </section>
        <section>
          <h2>{nb('ISO 14001:2015')}</h2>
          {cert('ISO 14001 – 00025364', ro ? '13 iunie 2014' : '13 June 2014', ro ? 'Activități on-site incluzând și fiind asociate cu: Operator portuar. Terminal RO-RO și mărfuri generale.' : 'On-site activities including and associated with: Port operator. RO-RO terminal and general goods.')}
        </section>
      </div>
    </>
  )
}
