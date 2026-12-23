import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Picture } from '@/components/Picture'
import { PageHead } from '@/components/RenderPage'
import { RequestButton } from '@/components/RequestButton'
import { getSpecials } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ kind: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getSpecials()).map((s) => ({ kind: s.slug }))

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { kind } = await params
  const s = (await getSpecials()).find((x) => x.slug === kind)
  return s ? pageMetadata({ slug: `curele-speciale/${s.slug}`, title: `${s.title}: curele speciale`, meta: { description: `${s.lead} Fotografii și cerere de ofertă la QUID T.` } }) : {}
}

export default async function SpecialPage({ params }: Args) {
  const { kind } = await params
  const all = await getSpecials()
  const i = all.findIndex((x) => x.slug === kind)
  const s = all[i]
  if (!s) notFound()
  const next = all[(i + 1) % all.length]!
  return (
    <>
      <PageHead
        hero={{ title: s.title, lead: `${s.lead} Pentru detalii și preț, sunați la [0727 874 243](tel:+40727874243).` }}
        up={{ label: 'Curele speciale', href: '/curele-speciale' }}
      />
      <div className="wrap category">
        {s.also && (
          <p>
            Vedeți și: <Link href={s.also.href}>{s.also.label}</Link>
          </p>
        )}
        <p>
          Adăugați modelele dorite în <Link href="/contact#cerere">cerere</Link>, apoi trimiteți-o prin e-mail.
        </p>
        <ul className="tiles samples">
          {s.items.map((x) => (
            <li id={x.id} key={x.id}>
              <Picture alt="" media={x.image} />
              <h2>{x.name}</h2>
              <RequestButton item={`${x.name} (${s.title})`} />
            </li>
          ))}
        </ul>
        <p className="next">
          Mai departe: <Link href={`/curele-speciale/${next.slug}`}>{next.title}</Link>
        </p>
      </div>
    </>
  )
}
