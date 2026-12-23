import { A, joined } from '@/components/Md'
import { Ask, PageHead } from '@/components/Parts'
import { Picture } from '@/components/Picture'
import { getPage } from '@/data/site'
import type { PartnersPage } from '@/types'
import { metadataFor } from '@/utilities/siteMetadata'

export default async function Partners() {
  const p = await getPage<PartnersPage>('parteneri')
  return (
    <>
      <PageHead lead={p.lead} title={p.title} />
      <div className="wrap partners">
        {p.partners.map((d) => (
          <section key={d.title}>
            <div>
              <h2>{joined(d.title)}</h2>
              <p>{joined(d.text)}</p>
              <ul className="dots">
                {d.items.map((i) => (
                  <li key={i}>{joined(i)}</li>
                ))}
              </ul>
              {d.link && (
                <p>
                  <A href={d.link.href}>{d.link.label}</A>
                </p>
              )}
            </div>
            <div className="partner-photos">
              {d.photos.map((m) => (
                <Picture key={m.id} media={m} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <Ask />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('parteneri')
  return metadataFor('/parteneri', p.title, p.meta.description)
}
