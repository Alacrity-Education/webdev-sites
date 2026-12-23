import { CallBand, PageHead, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { LININGS } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Respete sicriu', 'Respete (lenjerii) pentru sicrie: Ada satin și Alpin Dantelă, din câte cinci piese, pentru sicrie în 4 și în 6 colțuri. Comenzi la 0742 578 187.', '/respete-sicriu')

export default function Page() {
  return (
    <>
      <PageHead title="Respete sicriu" lead="Lenjerii pentru sicrie, din câte cinci piese. Se pot comanda și cu mai puține." />
      <div className="wrap section linings">
        {LININGS.map((p) => (
          <article key={p.slug}>
            <Pic name={p.photos[0]} sizes="(min-width: 800px) 560px, 100vw" eager className="framed" />
            <h2><a href={`/${p.slug}`}>{p.name}</a></h2>
            <dl className="facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </article>
        ))}
      </div>
      <CallBand>Spuneți modelul, forma sicriului (în 4 sau în 6 colțuri) și piesele de care nu aveți nevoie. Prețurile nu sunt publicate pe site.</CallBand>
      <Source href={`${OFFICIAL}/respete-sicriu/`} />
    </>
  )
}
