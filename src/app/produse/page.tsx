import type { Metadata } from 'next'
import { Placeholder } from '@/blocks/RenderBlocks'
import { GroupDrawing } from '@/components/Drawings'
import { joined } from '@/components/Md'
import { PageHead } from '@/components/RenderPage'
import { Request } from '@/components/Request'
import { getGlobal, getGroups } from '@/data/site'
import type { Contact } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Echipamente pentru chirurgie și ATI, explorări funcționale, mobilier medical, dezinfecție, spălătorii, consumabile medicale și prosectură. Classimed, Timișoara.' },
})

export default async function Products() {
  const [groups, c] = await Promise.all([getGroups(), getGlobal<Contact>('contact')])
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: 'Bifați ce vă interesează și cereți oferta într-un singur e-mail.' }} />
      <div className="wrap catalog">
        <nav aria-label="Grupe de produse">
          <ol>
            {groups.map((g) => (
              <li key={g.slug}>
                <a href={`#${g.slug}`}>{g.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <Request email={c.email}>
          {groups.map((g) => (
            <fieldset id={g.slug} key={g.slug}>
              <legend className="sr">{g.title}</legend>
              <div className="group-head">
                <GroupDrawing slug={g.slug} />
                <div>
                  <h2>{g.title}</h2>
                  {g.via && <p className="muted">{g.via}</p>}
                </div>
              </div>
              <ul>
                {g.products.map((p) => (
                  <li key={p.name}>
                    <label>
                      <input name="produs" type="checkbox" value={p.name} />
                      <span>{joined(p.name)}</span>
                      {p.via && <small>{p.via}</small>}
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          ))}
          <Placeholder>modele, mărci și fișe tehnice pentru fiecare grupă; ce înseamnă pentru o comandă „direct”, „furnizor RO” și „custodie”; termenele de livrare.</Placeholder>
        </Request>
      </div>
    </>
  )
}
