import { EQUIPMENT, FLEET } from '@content/fleet'
import { photo } from '@content/photos'
import { Actions, PageHead, Picture } from '@/components/Bits'
import { SeatBar } from '@/components/SeatBar'
import type { Lang } from '@/lib/i18n'

const C = {
  hu: {
    title: 'Járműpark',
    lead: 'Autóbuszaink 16\u2011tól 50 férőhelyig állnak a kedves utasok rendelkezésére.',
    equipment: 'Autóbuszaink felszereltsége',
    ask: 'Kérdezze meg telefonon, melyik jármű felel meg az útjához, és mivel van felszerelve.',
    other: 'Más méretre van szüksége?',
    otherText: '17 és 26 férőhelyes járművel is állunk rendelkezésére. Hívjon vagy írjon az úttal kapcsolatban.',
  },
  ro: {
    title: 'Parc auto',
    lead: 'Autobuzele noastre, de la 16 la 50 de locuri, stau la dispoziția pasagerilor.',
    equipment: 'Dotările autobuzelor noastre',
    ask: 'Întrebați la telefon ce vehicul se potrivește călătoriei dvs. și ce dotări are.',
    other: 'Aveți nevoie de altă mărime?',
    otherText: 'Vă stau la dispoziție și vehicule cu 17 și 26 de locuri. Sunați sau scrieți-ne despre călătorie.',
  },
} as const

export function Fleet({ lang }: { lang: Lang }) {
  const c = C[lang]
  return (
    <>
      <PageHead title={c.title}><p className="lead">{c.lead}</p></PageHead>
      <section className="wrap equipment">
        <h2>{c.equipment}</h2>
        <ul>{EQUIPMENT[lang].map((e) => <li key={e}>{e}</li>)}</ul>
        <p>{c.ask}</p>
      </section>
      {FLEET.map((v) => (
        <section key={v.id} id={v.id} className="wrap vehicle">
          <div className="vehicle-head">
            <h2>{v.name}</h2>
            <p>{v.seats[lang]}</p>
            <SeatBar min={v.min} max={v.max} />
          </div>
          <div className="gallery" data-n={v.photos.length}>
            {v.photos.map((id) => <Picture key={id} photo={photo(id)} lang={lang} />)}
          </div>
          {v.extra && <div className="gallery" data-n={v.extra.length}>{v.extra.map((id) => <Picture key={id} photo={photo(id)} lang={lang} />)}</div>}
        </section>
      ))}
      <section className="section band">
        <div className="wrap">
          <h2>{c.other}</h2>
          <p>{c.otherText}</p>
          <Actions lang={lang} />
        </div>
      </section>
    </>
  )
}
