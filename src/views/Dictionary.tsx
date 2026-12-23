import { imo, incoterms } from '@content/dictionary'
import { OfferPanel, PageHead } from '@/components/Bits'
import { label, type Lang, pages, tr, url } from '@/site/pages'

const slug = (n: string, l: Lang) => `${tr(l, 'clasa', 'class')}-${n.toLowerCase()}`
const groupTitle = (id: 'any' | 'water', l: Lang) =>
  id === 'any' ? tr(l, 'Toate tipurile de transport', 'Any mode of transport') : tr(l, 'Transport maritim și căi navigabile interioare', 'Sea and inland waterways')

export const Dictionary = ({ l }: { l: Lang }) => (
  <>
    <PageHead title={pages.dictionary[l].title} lead={tr(l, 'Clasele de mărfuri periculoase și condițiile de livrare, explicate pe scurt.', 'Dangerous goods classes and delivery terms, briefly explained.')} />
    <div className="wrap two tail">
      <section aria-labelledby="imo">
        <h2 id="imo"><a href={url('imo', l)}>{label('imo', l)}</a></h2>
        <ul className="index">
          {imo[l].map((c) => <li key={c.n}><a href={`${url('imo', l)}#${slug(c.n, l)}`}><b>{c.n}</b> {c.name}</a></li>)}
        </ul>
      </section>
      <section aria-labelledby="incoterms">
        <h2 id="incoterms"><a href={url('incoterms', l)}>{label('incoterms', l)}</a></h2>
        <ul className="index">
          {incoterms.flatMap((g) => g.terms).map((t) => <li key={t.code}><a href={`${url('incoterms', l)}#${t.code.toLowerCase()}`}><b>{t.code}</b> {t.name}</a></li>)}
        </ul>
      </section>
    </div>
  </>
)

export const Imo = ({ l }: { l: Lang }) => (
  <>
    <PageHead title={label('imo', l)} lead={tr(l, 'Transportăm mărfuri periculoase (IMO/ADR). Scrieți-⁠ne clasa mărfii când cereți oferta.', 'We transport dangerous goods (IMO/ADR). Tell us the class of your cargo when you ask for a quote.')} />
    <div className="wrap split tail">
      <ul className="classes">
        {imo[l].map((c) => (
          <li key={c.n} id={slug(c.n, l)}>
            <p className={c.n.length > 1 ? 'num num-word' : 'num'}>{c.n}</p>
            <div>
              <h2>{c.n.length > 1 ? c.name : <><span className="sr">{tr(l, 'Clasa', 'Class')} {c.n}: </span>{c.name}</>}</h2>
              {c.text && <p>{c.text}</p>}
              {c.parts && <dl>{c.parts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            </div>
          </li>
        ))}
      </ul>
      <OfferPanel l={l} />
    </div>
  </>
)

export function Incoterms({ l }: { l: Lang }) {
  const who = { s: tr(l, 'vânzător', 'seller'), b: tr(l, 'cumpărător', 'buyer') }
  const heads = tr(l, ['Transport principal', 'Asigurare', 'Vămuire export', 'Vămuire import'], ['Main carriage', 'Insurance', 'Export customs', 'Import customs'])
  return (
    <>
      <PageHead
        title={tr(l, 'Condiții de livrare Incoterms 2010', 'Incoterms 2010 delivery terms')}
        lead={tr(l, 'INCOTERMS vine de la „International Commercial Terms”, Termeni de Comerț Internațional. Ei stabilesc modalitatea de livrare, transferul riscurilor și repartizarea cheltuielilor de transport între vânzător și cumpărător.', '“Incoterms”, or International Commercial Terms, are internationally accepted terms defining the responsibilities of exporters and importers in the arrangement of shipments and the transfer of liability. They do not cover the transfer of title of goods.')}
      />
      <div className="wrap tail">
        <p className="notice">{tr(l, 'Definițiile de aici sunt pentru ediția 2010. Verificați ce ediție Incoterms este scrisă în contractul dumneavoastră.', 'The definitions here are for the 2010 edition. Check which Incoterms edition your contract names.')}</p>
        <section aria-labelledby="cine">
          <h2 id="cine">{tr(l, 'Cine plătește, pe scurt', 'Who pays, at a glance')}</h2>
          <table>
            <thead><tr><th scope="col">Incoterms 2010</th>{heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {incoterms.flatMap((g) => g.terms).map((t) => (
                <tr key={t.code}>
                  <th scope="row"><a href={`#${t.code.toLowerCase()}`}>{t.code}</a> <span>{t.name}</span></th>
                  {([t.carriage, t.insured ? 's' : null, t.exp, t.imp] as const).map((v, i) => (
                    <td key={i} data-head={heads[i]} className={v === 's' ? 'seller' : undefined}>{v ? who[v] : '–'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        {incoterms.map((g) => (
          <section key={g.id} className="terms">
            <h2>{groupTitle(g.id, l)}</h2>
            {g.terms.map((t) => (
              <article key={t.code} id={t.code.toLowerCase()}>
                <h3>{t.code} <span>{t.name}</span></h3>
                <div>{t.text[l].map((p) => <p key={p}>{p}</p>)}</div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
