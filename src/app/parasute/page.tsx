import { AskCard, ProductCard } from '@/components/Card'
import { Confirm } from '@/components/Confirm'
import { PageHead } from '@/components/RenderPage'
import { getGlobal, getSubs } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'parasute',
  title: 'Parașute',
  meta: { description: 'Parașute pentru personal, scaun de catapultare, frânare avioane, load master, cargo și proiectile de iluminat, de la Condor Camp, București.' },
})

export default async function Parachutes() {
  const { phone } = await getGlobal<Contact>('contact')
  const [all] = await getSubs('parasute')
  return (
    <>
      <PageHead hero={{ title: 'Parașute', lead: 'Pentru personal, echipaje, avioane, încărcături și proiectile de iluminat. Consultanța pentru reparație, mentenanță și proiectare este la [Consultanță](/consultanta).' }} />
      <div className="band">
        <div className="wrap">
          <ul className="cards cards-wide">
            {all!.categories.flatMap((c) =>
              c.products.length ? c.products.map((p, i) => <ProductCard id={i ? undefined : c.slug} key={p.id} p={p} />) : [<AskCard id={c.slug} key={c.id} phone={phone} title={c.title} />],
            )}
          </ul>
          <Confirm />
        </div>
      </div>
    </>
  )
}
