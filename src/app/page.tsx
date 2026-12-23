import { ADDRESS, FAX, MAP, MOBILE, OFFICE } from '@content/company'
import { photos } from '@content/photos'
import { HOW, href, service, WHAT } from '@content/services'
import { Call, Mail, nb, OfferBand, Pic, Tel } from '@/components/Bits'
import { LoadPlan } from '@/components/LoadPlan'

const modes = [
  {
    mode: 'grupaj' as const, title: 'Grupaj (LTL)', to: 'grupaj-ltl', more: 'Despre grupaj',
    text: 'Marfa dvs. călătorește cu marfa altor clienți. Costă mai puțin.',
    time: '3–7 zile (februarie 2016)', load: 'de la un palet, o cutie sau un colet',
  },
  {
    mode: 'complet' as const, title: 'Camion complet (FTL)', to: 'camion-complet-ftl', more: 'Despre camionul complet',
    text: 'Camionul încarcă doar marfa dvs. și merge direct la destinație.',
    time: 'mai scurt decât la grupaj', load: 'marfă generală sau ADR',
  },
  {
    mode: 'express' as const, title: 'Express și dedicat', to: 'express', more: 'Despre transportul express',
    text: 'O mașină mică, rezervată pentru dvs., cu doi șoferi la nevoie.',
    time: '24–48 de ore (august 2017)', load: '1,5 t, între 1 și 8 paleți',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo" src="/images/camion-paul-trans-1400.webp" width={2200} height={1238} fetchPriority="high"
          srcSet="/images/camion-paul-trans-800.webp 800w, /images/camion-paul-trans-1400.webp 1400w, /images/camion-paul-trans-2200.webp 2200w"
          sizes="(max-width: 1000px) 170vw, 115vw"
          alt="Camion alb cu semiremorcă Paul - Trans și acoperiș galben, văzut de sus, pe platforma de beton"
        />
        <div className="wrap hero-text">
          <h1>Transport și expediții de marfă</h1>
          <p className="lead">Camioane proprii și casă de expediții la Timișoara, din anul 2000. Ducem marfă în România și în toată Europa.</p>
          <p className="buttons"><a className="btn" href="/cerere-oferta">Cere ofertă</a><Call line /></p>
        </div>
      </section>

      <section className="wrap section" id="cum-pleaca-marfa">
        <h2>Cum pleacă marfa</h2>
        <p className="intro">Alegeți după cantitate și grabă. Termenele sunt orientative; pe cel exact îl primiți în ofertă.</p>
        <div className="modes">
          {modes.map((m) => (
            <div className="mode" key={m.mode}>
              <LoadPlan mode={m.mode} />
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <dl>
                <div><dt>Termen</dt><dd>{m.time}</dd></div>
                <div><dt>Marfă</dt><dd>{m.load}</dd></div>
              </dl>
              <p className="go"><a href={href(m.to)}>{m.more}</a></p>
            </div>
          ))}
        </div>
        <p className="legend"><span className="key key-mine" />marfa dvs. <span className="key key-other" />marfa altor clienți</p>
      </section>

      <section className="band">
        <div className="wrap section goods">
          <Pic photo={photos.loading} />
          <div>
            <h2>Ce transportăm</h2>
            <ul className="index">
              {[...WHAT, ...HOW.slice(3)].map((x) => {
                const v = service(x)
                return <li key={x}><a href={href(x)}>{v.name}</a><span>{v.line}</span></li>
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>La Timișoara, pe Calea Șagului</h2>
        <p className="intro">Sediul, depozitul și service-ul sunt pe DN 59, pe partea dreaptă după Metro.</p>
        <Pic photo={photos.row} className="wide" />
        <div className="yard">
          <div>
            <h3><a href="/depozitare-logistica">Depozitare și logistică</a></h3>
            <p>Mărfuri generale și ADR, pe rafturi sau pe suprafețe libere, cu picking, ambalare și raportarea stocurilor.</p>
          </div>
          <div>
            <h3><a href="/depozitare-logistica#transbordare">Transbordare non⁠-⁠stop</a></h3>
            <p>Mutăm marfa dintr⁠-⁠un camion în altul cu motostivuitorul sau cu podul rulant. Sunați la <Tel n={MOBILE} />.</p>
          </div>
          <div>
            <h3><a href="/service-auto">Service pentru camioane și ITP</a></h3>
            <p>Mecanică, electrică, tinichigerie, vopsitorie, geometrie, spălătorie și stație ITP.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section two">
          <div className="prose">
            <h2>Distribuție în România</h2>
            <p>Preluăm marfă paletată în fiecare zi și o livrăm în 24 sau 48 de ore, iar în anumite zone în 72 de ore. Confirmați termenul pentru zona dvs.</p>
            <p>Distribuim și mărfuri periculoase (ADR) sau produse care cer condiții HACCP.</p>
            <p className="go"><a href="/distributie-marfa">Despre distribuție</a></p>
          </div>
          <Pic photo={photos.pallets} />
        </div>
      </section>

      <OfferBand />

      <section className="wrap section two">
        <div className="prose">
          <h2>Contact</h2>
          <p>{ADDRESS.map((l) => <span className="row" key={l}>{l}</span>)}</p>
          <p><a href={MAP}>Caută pe Google Maps</a></p>
          <dl className="facts">
            <div><dt>Mobil, 24/24 h</dt><dd><Tel n={MOBILE} /></dd></div>
            <div><dt>Birou</dt><dd><Tel n={OFFICE} /></dd></div>
            <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
          </dl>
        </div>
        <Pic photo={photos.office} />
      </section>
    </>
  )
}
