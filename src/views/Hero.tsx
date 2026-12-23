import { Rack } from '@/components/Rack'
import { phones } from '@/lib/data'
import type { Lang } from '@/lib/routes'

type Props = { lang: Lang; title: string; lead: string; link: { label: string; href: string }; rack: string; products: string; id?: string }

/** The words on white, then the goods on their red shelf. */
export const Hero = ({ lang, title, lead, link, rack, products, id }: Props) => (
  <>
    <div className="wrap hero">
      <h1>{title}</h1>
      <div>
        <p className="lead">{lead}</p>
        <p className="actions">
          <a className="button strong" href={phones(lang)[0].href}>{phones(lang)[0].label}</a>
          <a className="button" href={link.href}>{link.label}</a>
        </p>
      </div>
    </div>
    <section id={id} className="shelf" aria-labelledby="raft">
      <h2 id="raft" className="sr">{rack}</h2>
      <Rack lang={lang} href={products} />
    </section>
  </>
)
