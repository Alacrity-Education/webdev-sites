import { Goods } from '@/components/Drawings'
import { CallButton, Card, Missing, PageHead } from '@/components/ui'
import { company } from '@/lib/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta('/comercializare-produse', 'Comercializare produse', 'Magazinul Media-Trans din Galați: uleiuri, aditivi și accesorii auto, produse alimentare și nealimentare de larg consum.')

export default function Shop() {
  return (
    <>
      <PageHead title="Comercializare produse" lead="Pentru mașină și pentru drum: uleiuri, aditivi, accesorii auto, produse alimentare și nealimentare."><Goods /></PageHead>
      <section className="wrap section">
        <h2>Ce găsiți în magazin</h2>
        <div className="cards">
          <Card icon="oil" title="Pentru mașină">O gamă variată de uleiuri, aditivi și accesorii auto.</Card>
          <Card icon="bag" title="De larg consum">Produse alimentare și nealimentare.</Card>
          <Card icon="cup" title="La cafenea">Cafea, ceai și băuturi răcoritoare, cât așteptați mașina de la spălat.</Card>
        </div>
      </section>
      <section className="wrap section split section-last">
        <div>
          <h2>Căutați un produs anume?</h2>
          <p>Întrebați la telefon dacă îl avem, înainte să veniți pe {company.workPoint}.</p>
          <p className="actions"><CallButton /></p>
        </div>
        <Missing items={['lista de produse și mărcile', 'prețurile', 'programul magazinului și al cafenelei']} />
      </section>
    </>
  )
}
