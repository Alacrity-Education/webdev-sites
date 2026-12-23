import { AdrPlate, CountryMap, Mail, OfferButton } from '@/components/Bits'

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div className="hero-text">
          <h1>Transport internațional <span className="nb">de mărfuri</span></h1>
          <p className="lead">Mărfuri generale și transport ADR specializat: România, Slovacia, Austria, Cehia.</p>
          <p><OfferButton /></p>
        </div>
        <CountryMap />
      </div>

      <section className="band">
        <div className="wrap section">
          <h2>Ce transportăm</h2>
          <div className="goods">
            <div>
              <h3>Mărfuri generale</h3>
              <p>Transport internațional de mărfuri generale.</p>
            </div>
            <div>
              <h3>Mărfuri periculoase <AdrPlate /></h3>
              <p>Transport ADR specializat.</p>
            </div>
          </div>
          <p className="more"><a href="/transport">Servicii și țări</a></p>
        </div>
      </section>

      <section className="wrap section ask">
        <div>
          <h2>Aveți marfă de transportat?</h2>
          <p>Scrieți-ne de unde pleacă marfa, unde trebuie să ajungă, ce este și cât cântărește.</p>
        </div>
        <div>
          <p className="big"><Mail /></p>
          <p className="more"><a href="/contact#oferta">Ce să cuprindă cererea de ofertă</a></p>
        </div>
      </section>
    </>
  )
}
