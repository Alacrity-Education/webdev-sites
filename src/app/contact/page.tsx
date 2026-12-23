import { Address } from '@/components/Address'
import { A } from '@/components/Md'
import { PageHead } from '@/components/Parts'
import { getContact, getPage } from '@/data/site'
import type { ContactPage } from '@/types'
import { metadataFor } from '@/utilities/siteMetadata'

export default async function ContactRoute() {
  const [p, c] = await Promise.all([getPage<ContactPage>('contact'), getContact()])
  return (
    <>
      <PageHead lead={p.lead} title={p.title} />
      <div className="wrap two contact">
        <section>
          <h2>Cerere de ofertă</h2>
          <p>Formularul are cinci câmpuri, toate obligatorii:</p>
          <dl className="specs">
            {p.fields.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>
            <A className="btn" href={c.form}>
              Deschideți formularul
            </A>
          </p>
        </section>
        <section>
          <h2>Sediu</h2>
          <Address c={c} />
          <p>
            <A href={c.map}>Căutați adresa pe hartă</A>
          </p>
        </section>
      </div>
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('contact')
  return metadataFor('/contact', p.title, p.meta.description)
}
