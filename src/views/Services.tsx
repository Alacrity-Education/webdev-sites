import { type Service, services } from '@content/services'
import { OfferPanel, Opening, PageHead, Photo, RiverMap, Rows } from '@/components/Bits'
import { label, type Lang, pages, servicePages, tr, url } from '@/site/pages'

export const Services = ({ l }: { l: Lang }) => (
  <>
    <PageHead title={pages.services[l].title} lead={tr(l, 'Cinci moduri de transport și serviciile de care are nevoie marfa pe drum.', 'Five modes of transport and the services your cargo needs on its way.')} />
    <div className="wrap split tail">
      <div>
        <ul className="service-list">
          {services.map((s) => (
            <li key={s.id}>
              <Photo name={s.small} l={l} />
              <div>
                <h2><a href={url(s.id, l)}>{label(s.id, l)}</a></h2>
                <p>{s.short[l]}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="after">{tr(l, 'Oferim și servicii de navlosire și agenturare nave. Cereți-⁠ne detalii la telefon sau prin e-mail.', 'We offer chartering and ship agency as well. Please ask us for details by phone or e-mail.')}</p>
      </div>
      <OfferPanel l={l} />
    </div>
  </>
)

const Blocks = ({ s, l }: { s: Service; l: Lang }) => (
  <>
    {s.blocks[l].map((b, i) => (
      <section key={i}>
        {b.h && <h2>{b.h}</h2>}
        {b.p?.map((p) => <p key={p}>{p}</p>)}
        {b.rows && <Rows rows={b.rows} />}
        {b.list && <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>}
        {b.after && <p>{b.after}</p>}
      </section>
    ))}
  </>
)

export function ServicePage({ id, l }: { id: Service['id']; l: Lang }) {
  const s = services.find((x) => x.id === id)!
  const others = servicePages.filter((x) => x !== id && x !== 'services')
  const more = (
    <nav className="others" aria-labelledby="alte">
      <h2 id="alte">{tr(l, 'Alte servicii', 'Other services')}</h2>
      <ul>{others.map((x) => <li key={x}><a href={url(x, l)}>{label(x, l)}</a></li>)}</ul>
    </nav>
  )
  if (!s.photo && id !== 'river')
    return (
      <>
        <PageHead title={label(id, l)} lead={s.lead[l]} />
        <div className="wrap split tail">
          <div className="text"><Blocks s={s} l={l} /></div>
          <div><OfferPanel l={l} />{more}</div>
        </div>
      </>
    )
  return (
    <>
      {s.photo ? <Opening l={l} title={label(id, l)} lead={s.lead[l]} photo={s.photo} /> : <PageHead title={label(id, l)} lead={s.lead[l]} />}
      {id === 'river' && (
        <section className="wrap river river-page" aria-labelledby="harta">
          <div>
            <h2 id="harta">{tr(l, 'Din portul Constanța spre vestul Europei', 'From Constanța port to western Europe')}</h2>
            <p>{tr(l, 'Datorită accesului prin canalul Dunăre–Marea Neagră, portul Constanța este un punct important pentru traficul de mărfuri către și dinspre căile navigabile interioare est-europene. El deschide traficul către țări fără ieșire directă la mare, precum Ungaria, Serbia, Slovacia și Austria.', 'Thanks to its access to the Danube–Black Sea Canal, Constanța port is an important point for freight to and from the inland waterways of Eastern Europe. It opens traffic to landlocked countries such as Hungary, Serbia, Slovakia and Austria.')}</p>
          </div>
          <RiverMap l={l} />
        </section>
      )}
      <div className="wrap split tail">
        <div className="text"><Blocks s={s} l={l} /></div>
        {s.photo ? more : <div><OfferPanel l={l} />{more}</div>}
      </div>
    </>
  )
}
