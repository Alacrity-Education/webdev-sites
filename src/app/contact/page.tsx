import { A, PageHead } from '@/components/Bits'
import { getGlobal, getPage } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function ContactPage() {
  const [page, c] = await Promise.all([getPage('contact'), getGlobal<Contact>('contact')])
  return (
    <>
      <PageHead lead={page.lead} title={page.title} />
      <div className="band">
        <div className="wrap cols">
          {c.units.map((u) => (
            <section className="unit" id={u.id} key={u.id}>
              <h2>{u.title}</h2>
              <p>
                <strong>{u.name}</strong>
              </p>
              <p>
                {c.address[0]}
                <br />
                {c.address[1]}
              </p>
              <dl>
                <dt>Tel/fax</dt>
                <dd>
                  {c.phones.map((p) => (
                    <a href={p.href} key={p.href}>
                      {p.label}
                    </a>
                  ))}
                </dd>
                <dt>E-mail</dt>
                <dd>
                  {c.emails.map((e) => (
                    <a href={`mailto:${e}`} key={e}>
                      {e}
                    </a>
                  ))}
                </dd>
              </dl>
              {u.placeholder && <p className="placeholder">{u.placeholder}</p>}
            </section>
          ))}
        </div>
      </div>
      <div className="band pale">
        <div className="wrap cols">
          <div>
            <h2>Cum ajungeți</h2>
            <p>
              {c.address[0]}, București
            </p>
            <p>
              <A href={c.map}>Căutați adresa pe hartă</A>
            </p>
          </div>
          <div>
            <h2>Program</h2>
            <p className="placeholder">{c.hours}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('contact')
  return pageMetadata('/contact', p.title, p.meta.description)
}
