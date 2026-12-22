import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, DIRECTIONS, EMAIL, EMAIL_ORDERS, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Adresa, telefonul și e-mailul Fundației de Dezvoltare Locală „Speranța” din Târgu Neamț.',
)

export default async function Page() {
  const building = await photo(1)
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap band split top">
        <div>
          <Facts
            rows={[
              ['Adresa', <>{ADDRESS}<br /><Ext href={DIRECTIONS}>Vezi pe hartă</Ext></>],
              ['Telefon și fax', <a href={PHONE.href} key="t">{PHONE.label}</a>],
              ['E-mail', <a href={`mailto:${EMAIL}`} key="e">{EMAIL}</a>],
              ['Comenzi', <a href={`mailto:${EMAIL_ORDERS}`} key="c">{EMAIL_ORDERS}</a>],
              ['Program', <Todo key="p">zile și ore de lucru cu publicul</Todo>],
            ]}
          />
        </div>
        <figure>
          <Pic className="shot" photo={building} sizes="(min-width: 900px) 34rem, 100vw" />
          <figcaption>Sediul din strada Slt. Radu Teoharie</figcaption>
        </figure>
      </section>
    </>
  )
}
