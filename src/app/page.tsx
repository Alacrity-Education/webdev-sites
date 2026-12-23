import { PHOTO } from '@content/company'
import { Address, Buttons, Mail, Tel } from '@/components/Bits'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Transport de marfă intern și internațional</h1>
            <p className="lead">Transdadu este o firmă de transport din Cluj-Napoca.</p>
            <Buttons />
          </div>
          <div className="roundel"><img {...PHOTO} fetchPriority="high" /></div>
        </div>
      </section>
      <section className="wrap modes">
        <div>
          <h2>Transport intern</h2>
          <p>Transportăm marfă între localități din România.</p>
        </div>
        <div>
          <h2>Transport internațional</h2>
          <p>Transportăm marfă și în afara țării. Sunați pentru țara și ruta care vă interesează.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap band-row">
          <h2>Aveți ceva de transportat?</h2>
          <div>
            <p>Spuneți-ne de unde pleacă marfa, unde trebuie să ajungă și când.</p>
            <p><a className="btn btn-line" href="/detalii#oferta">Cum cereți o ofertă</a></p>
          </div>
        </div>
      </section>
      <section className="wrap reach">
        <div>
          <h2>Telefon / fax</h2>
          <p className="big"><Tel /></p>
        </div>
        <div>
          <h2>E-mail</h2>
          <p className="big"><Mail /></p>
        </div>
        <div>
          <h2>Sediul social</h2>
          <Address />
          <p>Vă rugăm să sunați înainte de a veni.</p>
        </div>
      </section>
    </>
  )
}
