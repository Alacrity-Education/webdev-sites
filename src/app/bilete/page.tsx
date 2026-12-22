import { Hours } from '@/components/Hours'
import { BoxOffice } from '@/components/Next'
import { Missing, PageHead } from '@/components/Parts'
import { PHONES, TICKETS } from '@/site/links'
import { page } from '@/site/meta'
import { buildTime } from '@/site/time'

export const metadata = page('Bilete', 'Bilete cu locuri la alegere la Teatrul Luceafărul Iași: prețuri, cumpărare online și programul casei de bilete.')

const tel = (p: string) => `tel:+4${p.replace(/ /g, '')}`

export default function Page() {
  return (
    <>
      <PageHead title="Bilete" lead="Bilete cu locuri la alegere, online sau de la casa de bilete, pentru sala mare și sala mică." />
      <div className="wrap section split">
        <section>
          <h2>Online, pe bilet.ro</h2>
          <p><a className="btn" href={TICKETS} rel="noopener">Cumpărați bilete<span className="sr"> pe bilet.ro</span></a></p>
          <ol className="steps">
            <li>Alegeți spectacolul și apăsați „Cumpără bilete”.</li>
            <li>Sub descriere și hartă, selectați reprezentația.</li>
            <li>Alegeți numărul de bilete, apoi locurile, direct pe planul sălii.</li>
            <li>Intrați în cont și plătiți.</li>
          </ol>
        </section>
        <section>
          <h2>Prețuri</h2>
          <div className="table-wrap">
            <table className="prices">
              <thead><tr><td /><th scope="col">Adulți</th><th scope="col">Școlari</th></tr></thead>
              <tbody>
                <tr><th scope="row">Spectacol</th><td>48 lei</td><td>12 lei</td></tr>
                <tr><th scope="row">Premieră</th><td>50 lei</td><td>12,50 lei</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <div className="tint">
        <div className="wrap section split">
          <section>
            <h2>Casa de bilete</h2>
            <BoxOffice built={buildTime()} />
            <Hours />
            <p className="hours-note">
              De confirmat duminica: 9–18:30 este pe pagina oficială Bilete (9 octombrie 2026), iar pagina Contact (28 octombrie 2025) dă 10–13 și 16–19. Programul dintre 23 decembrie
              și 4 ianuarie nu este publicat.
            </p>
          </section>
          <section>
            <h2>Grupuri de elevi</h2>
            <p>
              Profesorii pot programa reprezentații pentru grupuri, la teatru sau în alte spații, inclusiv spectacolele-lectură din
              proiectul <a href="/noutati/teatrul-trece-bacul">„Teatrul trece Bacul”</a>. Programările se fac la telefon.
            </p>
            <ul className="plain">{PHONES.map((p) => <li key={p}><a href={tel(p)}>{p}</a></li>)}</ul>
            <p><Missing>regulile de returnare a biletelor și informații despre accesul persoanelor cu dizabilități</Missing></p>
          </section>
        </div>
      </div>
    </>
  )
}
