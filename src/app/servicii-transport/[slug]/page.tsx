import type { Metadata } from 'next'

import { service, services } from '@content/services'
import { Call, OfferBand, PageHead, Pic } from '@/components/Bits'
import { Blocks } from '@/components/Blocks'
import { LoadPlan } from '@/components/LoadPlan'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = service((await params).slug)
  return { title: s.title, description: `${s.lead} Ofertă la 0766 060 384 sau contact@paul-trans.ro.` }
}

export default async function Page({ params }: Props) {
  const s = service((await params).slug)
  return (
    <>
      <PageHead title={s.title} lead={s.lead} up={{ href: '/servicii-transport', label: 'Servicii transport' }} />
      <div className="wrap section detail">
        <div className="prose"><Blocks blocks={s.blocks} /></div>
        <aside>
          {s.plan && <div className="plan-box"><LoadPlan mode={s.plan} /></div>}
          {s.photo && <Pic photo={s.photo} eager className={s.photo.height > s.photo.width ? 'portrait' : undefined} />}
          {s.more && <div className="small-photos">{s.more.map((p) => <Pic key={p.url} photo={p} />)}</div>}
          <div className="ask ask-wide">
            <h2>Cereți un preț</h2>
            <p>Avem nevoie de traseu, date, felul mărfii, cantitate și volum.</p>
            <p className="buttons"><a className="btn" href="/cerere-oferta">Cere ofertă</a><Call line /></p>
          </div>
        </aside>
      </div>
      <OfferBand title="Nu știți ce vi se potrivește?">Spuneți⁠-⁠ne ce aveți de trimis și unde, iar noi vă propunem varianta. Pe mobil răspundem 24 de ore din 24.</OfferBand>
    </>
  )
}
