import Link from 'next/link'
import { joined } from '@/components/Md'
import { Ask, PageHead } from '@/components/Parts'
import { Picture } from '@/components/Picture'
import { getCategories, getGroups } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getGroups()).map((g) => ({ group: g.slug }))

const load = async ({ params }: Args) => {
  const { group } = await params
  return (await getGroups()).find((g) => g.slug === group)!
}

export default async function GroupPage(args: Args) {
  const [g, cats] = await Promise.all([load(args), getCategories()])
  const pages = g.items.filter((i) => i.slug)
  const ask = g.items.filter((i) => !i.slug)
  return (
    <>
      <PageHead lead={g.lead} title={g.title} trail={[{ label: 'Produse', href: '/produse' }]} />
      <ul className="wrap cards">
        {pages.map((i) => (
          <li key={i.slug}>
            <Link href={`/${g.slug}/${i.slug}`}>
              {i.photo ? (
                <span className="card-photo">
                  <Picture decorative media={i.photo} />
                </span>
              ) : (
                <span aria-hidden="true" className="card-photo card-word">
                  OPC
                </span>
              )}
              <strong>{joined(cats.find((c) => c.slug === i.slug)!.title)}</strong>
              <span>{joined(i.text)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="wrap band on-request">
        <h2>La cerere</h2>
        <p className="intro">
          Modelele și fișele tehnice din aceste categorii se cer prin <Link href="/contact">formularul de contact</Link>.
        </p>
        <ul>
          {ask.map((i) => (
            <li id={i.id} key={i.id}>
              <div>
                <h3>{i.title}</h3>
                {i.text && <p>{joined(i.text)}</p>}
              </div>
              {i.photo && <Picture media={i.photo} />}
            </li>
          ))}
        </ul>
      </section>
      <Ask />
    </>
  )
}

export const generateMetadata = async (args: Args) => {
  const g = await load(args)
  return metadataFor(`/${g.slug}`, g.title, g.lead)
}
