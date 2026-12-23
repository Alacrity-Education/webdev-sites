import { HOURS, shop, SLOGAN, TOWN, transport, wholesale } from '@content/company'
import { CallButton, Tel } from '@/components/Bits'
import { Axles, Cab, Cargo, Parts } from '@/components/Drawings'

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap rig">
          <div className="rig-box">
            <h1>Transportăm marfă și vindem piese auto, din Câmpulung Muscel</h1>
            <p className="lead">{SLOGAN}.</p>
            <p className="buttons">
              <CallButton n={transport.phone}>Transport</CallButton>
              <CallButton n={shop.phone} line>Magazin piese auto</CallButton>
            </p>
          </div>
          <Cab />
          <Axles n={3} className="rig-rear" />
          <Axles n={1} className="rig-drive" />
        </div>
      </div>

      <section className="wrap section about">
        <div className="prose">
          <h2>Despre noi</h2>
          <p>Activitatea noastră principală este transportul rutier de marfă, intern și internațional. În paralel, vindem piese de schimb auto, <span className="nowrap">en-gross</span> și <span className="nowrap">en-detail</span>.</p>
          <p>Misiunea noastră este să oferim servicii de calitate și soluții optime de transport, la standarde înalte de calitate și precizie în fiecare etapă.</p>
          <p>Ne susțin investițiile permanente, seriozitatea în relațiile de parteneriat și flexibilitatea față de nevoile fiecărui client.</p>
        </div>
        <dl className="years">
          <div><dt>1991</dt><dd>Începem comerțul en-gross cu piese de schimb auto</dd></div>
          <div><dt>1998</dt><dd>Începem vânzarea en-detail</dd></div>
          <div><dt>2000</dt><dd>Începem transportul rutier de marfă</dd></div>
        </dl>
      </section>

      <section className="band section">
        <div className="wrap">
          <h2>Servicii oferite</h2>
          <div className="two services">
            <article>
              <div className="stand"><Cargo /></div>
              <h3><a href="/transport">Transport intern și internațional</a></h3>
              <p>Camioane complete și grupaj de mărfuri, la import și la export. Camioane cu capacitate de <span className="nowrap">20 de tone</span>, cu volum normal sau mega.</p>
              <p className="call">Telefon: <Tel n={transport.phone} /></p>
            </article>
            <article>
              <div className="stand"><Parts /></div>
              <h3><a href="/piese-auto">Vânzare piese auto</a></h3>
              <p>Magazin cu piese pentru autoturisme de producție internă și internațională. <span className="nowrap">En-gross</span>, în principal piese pentru ARO, Raba, Saviem, piese de tractor și altele.</p>
              <p className="call">Magazin: <Tel n={shop.phone} /><br />En-gross: <Tel n={wholesale.phone} /></p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap section visit">
        <h2>Unde ne găsiți</h2>
        <div className="two">
          {[shop, wholesale].map((d) => (
            <p key={d.id}><strong>{d.name}</strong><br />{d.street}, {TOWN}<br />{HOURS}. Sunați înainte de a veni: <Tel n={d.phone} /></p>
          ))}
        </div>
        <p className="more"><a href="/contact">Toate datele de contact</a></p>
      </section>
    </>
  )
}
