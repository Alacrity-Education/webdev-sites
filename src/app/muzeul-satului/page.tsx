import { MonumentCard, PageHead, Photo } from '@/components/Parts'
import { getMonuments, getPhoto, ZONES, type Zone } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('muzeul-satului')

export default async function Page() {
  const [monuments, interior] = await Promise.all([getMonuments(), getPhoto(7)])
  const zones = (Object.keys(ZONES) as Zone[]).map((z) => ({ z, list: monuments.filter((m) => m.zone === z) }))
  return (
    <>
      <PageHead title="Muzeul Satului" lead="De cum intrați pe poarta monumentală, sunteți într-un sat cu miros de iarbă cosită și de lemn bătrân. Fiecare casă spune o poveste.">
        <nav aria-label="Zone etnografice" className="chips">
          {zones.map(({ z, list }) => <a key={z} href={`#${z}`}>{ZONES[z]} <span>{list.length}</span></a>)}
        </nav>
      </PageHead>
      <section className="section wrap split split-photo">
        <figure><Photo img={interior} eager /></figure>
        <div>
          <h2>Gospodăria maramureșeană</h2>
          <p>Casa este nucleul gospodăriei. În jurul ei stau șura, grajdul, găbănașul și cotețele pentru porci și păsări, iar alături instalațiile tehnice: oloinița, teascul și batoza.</p>
          <p>Înăuntru, cuptorul, mobilierul și piesele de decor arată cum se trăia: ocupația, starea socială și gustul celor care au locuit acolo.</p>
          <p className="actions">
            <a className="btn" href="/tur-virtual">Tur virtual</a>
            <a className="btn btn-line" href="/informatii-utile">Program și tarife</a>
          </p>
        </div>
      </section>
      {zones.map(({ z, list }) => (
        <section key={z} id={z} className="section wrap zone">
          <h2>{ZONES[z]}</h2>
          <div className="cards cards-4">{list.map((m) => <MonumentCard key={m.id} m={m} />)}</div>
        </section>
      ))}
    </>
  )
}
