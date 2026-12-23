import Link from 'next/link'
import { AskCard, CardPhoto } from '@/components/Card'
import { Confirm } from '@/components/Confirm'
import { joined } from '@/components/Md'
import { PageHead } from '@/components/RenderPage'
import { count, getGlobal, getSubs, hrefOf, subId } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'salvare-si-recuperare',
  title: 'Echipamente de salvare și recuperare pentru aviație',
  meta: { description: 'Tărgi, coșuri și veste de salvare, echipamente pentru salvare din elicopter, protecție pentru salvatori, semnalizare și mentenanță.' },
})

export default async function Rescue() {
  const { phone } = await getGlobal<Contact>('contact')
  const subs = await getSubs('salvare')
  return (
    <>
      <PageHead hero={{ title: 'Echipamente de salvare și recuperare pentru aviație', lead: 'Alegeți o categorie sau [căutați în toate produsele](/produse).' }} />
      <div className="band">
        <div className="wrap stack">
          {subs.map((s) => (
            <section id={subId(s.title)} key={s.title}>
              <h2>{s.title}</h2>
              <ul className="cards">
                {s.categories.map((c) =>
                  c.products.length ? (
                    <li className="card" key={c.id}>
                      <Link className="card-link" href={hrefOf(c)}>
                        <CardPhoto media={c.photo ?? c.products.find((p) => p.photos.length)?.photos[0]} />
                        <h3>{joined(c.title)}</h3>
                        <span>{count(c.products.length)}</span>
                      </Link>
                    </li>
                  ) : (
                    <AskCard id={c.slug} key={c.id} level="h3" phone={phone} title={c.title} />
                  ),
                )}
              </ul>
            </section>
          ))}
          <Confirm />
        </div>
      </div>
    </>
  )
}
