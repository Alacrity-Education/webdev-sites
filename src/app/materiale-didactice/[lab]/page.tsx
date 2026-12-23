import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Docs } from '@/components/Docs'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Products } from '@/components/Products'
import { getLabs, labHref } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ lab: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getLabs()).map((l) => ({ lab: l.slug }))
const find = async (slug: string) => (await getLabs()).find((l) => l.slug === slug)

export default async function LabPage({ params }: Args) {
  const l = await find((await params).lab)
  if (!l) notFound()
  const near = (await getLabs()).filter((o) => o.group === l.group && o.id !== l.id)
  const banner = l.photo && l.photo.width / l.photo.height > 1.8
  return (
    <>
      <div className={`lab-head wrap${l.photo && !banner ? ' lab-head-photo' : ''}`}>
        <div>
          <p className="crumb">
            <Link href="/materiale-didactice">Materiale didactice</Link>
          </p>
          <h1>{joined(l.title)}</h1>
          <p className="lead">
            <Md>{l.lead}</Md>
          </p>
          <Buttons
            actions={[
              { label: 'Cereți o ofertă', href: '/comanda' },
              ...(l.docs[0] ? [{ label: /^Catalog/.test(l.docs[0].label) ? 'Deschideți catalogul' : 'Deschideți oferta', href: l.docs[0].href }] : []),
            ]}
          />
        </div>
        {l.photo && <Picture media={l.photo} priority />}
      </div>
      <div className="wrap lab-body">
        {l.covers && (
          <section>
            <h2>{joined(l.covers.title)}</h2>
            <ul className="dots two">
              {l.covers.items.map((c) => (
                <li key={c}>{joined(c)}</li>
              ))}
            </ul>
          </section>
        )}
        {l.docs.length > 0 && (
          <section>
            <h2>Cataloage și documente</h2>
            <Docs docs={l.docs} />
          </section>
        )}
        {l.note && (
          <p className="lab-note">
            <Md>{l.note}</Md>
          </p>
        )}
        {l.list && (
          <section>
            <h2>{joined(l.list.title)}</h2>
            <Products from={l.list.from} partial={l.list.partial} sections={l.list.sections} />
          </section>
        )}
        {l.links && (
          <section>
            <h2>La producători</h2>
            <Docs docs={l.links} />
          </section>
        )}
        <nav aria-label="Alte laboratoare" className="near">
          <h2>{l.group}</h2>
          <ul>
            {near.map((o) => (
              <li key={o.slug}>
                <Link href={labHref(o)}>{o.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const l = await find((await params).lab)
  return l ? pageMetadata({ slug: `materiale-didactice/${l.slug}`, title: l.title, meta: { description: l.lead } }) : {}
}
