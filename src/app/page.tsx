import { FOUNDED } from '@content/company'
import { Address, CallButton, Cross, MailButton, Request } from '@/components/Bits'
import { Rig } from '@/components/Rig'

export default function Home() {
  return (
    <>
      <Rig>
        <h1>Transport intern și internațional de mărfuri</h1>
        <p className="lead">SOSAN este firmă de transport și casă de expediții din Baia Mare.</p>
        <p className="buttons"><CallButton /><MailButton /></p>
      </Rig>
      <div className="crosses">
        <Cross title="Ce facem">
          <div className="pair">
            <div>
              <h3>Transport de mărfuri</h3>
              <p>Transportăm mărfuri generale, în țară și în străinătate.</p>
            </div>
            <div>
              <h3>Casă de expediții</h3>
              <p>Lucrăm și ca expeditori, nu doar ca transportatori.</p>
            </div>
          </div>
          <p className="more"><a href="/servicii">Despre servicii</a></p>
        </Cross>
        <Cross title="Cum cereți o ofertă"><Request /></Cross>
        <Cross title={`Din ${FOUNDED}`}>
          <p>SOSAN S.R.L. este o societate cu capital privat, înființată în anul {FOUNDED}.</p>
          <p className="more"><a href="/despre-noi">Despre noi</a></p>
        </Cross>
        <Cross title="Unde suntem"><Address /></Cross>
      </div>
    </>
  )
}
