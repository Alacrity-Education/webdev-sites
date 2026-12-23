import { nb, PageHead, Picture } from '@/components/Bits'
import type { Lang } from '@/site/pages'

export function News({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Știri' : 'News'} />
      <div className="wrap tail articles">
        {ro && (
          <article>
            <p className="small"><time dateTime="2013-10-14">14 octombrie 2013</time></p>
            <h2>Port fuels global car exports</h2>
            <p>Becky Anderson, de la CNN, explorează una dintre cele mai de succes afaceri din România: producătorul de automobile Dacia.</p>
          </article>
        )}
        <article>
          <p className="small"><time dateTime="2013-09-09">{ro ? '9 septembrie 2013' : '9 September 2013'}</time></p>
          <h2>{ro ? 'Export record din portul Constanța către Algeria' : 'Record transport from Constanța port to Algeria'}</h2>
          <div className="split">
            <div>
              {ro ? (
                <>
                  <p>Vineri, {nb('5 aprilie 2013')}, 6.000 de vehicule fabricate la Uzinele Dacia din Mioveni au plecat din portul Constanța către Algeria, pe nava „A Ladybug” (Gărgărița). A fost cel mai mare volum de vehicule expediat la export într-un singur transport de la preluarea Uzinelor Dacia de către Grupul Renault.</p>
                  <p>Din lot au făcut parte modelele Logan, Sandero, Symbol și Duster, atât sub sigla Dacia, cât și sub sigla Renault.</p>
                  <p>Încărcarea a durat patru zile și a fost făcută cu sprijinul Romcargo Maritim, pentru operarea portuară, și al Neptune Lines, pentru transportul maritim.</p>
                </>
              ) : (
                <>
                  <p>On Friday, {nb('5 April 2013')}, 6,000 vehicles produced at the Dacia plant in Mioveni left Constanța port for Algeria on the vessel “A Ladybug”. It was the largest volume of vehicles exported in one single transport since Renault Group took over the Dacia plant.</p>
                  <p>The vehicles were Logan, Sandero, Symbol and Duster models.</p>
                  <p>Loading took four days and was carried out by Romcargo Maritim, the port operator, and Neptune Lines, the sea operator.</p>
                </>
              )}
              <h3>{ro ? 'Nava „A Ladybug”' : 'The vessel “A Ladybug”'}</h3>
              <p>{ro ? <>Capacitate de {nb('8.000')} de vehicule, {nb('12 punți')}, lungime de {nb('232 m')}, lățime de {nb('32 m')}, înălțime de {nb('52 m')}.</> : <>Capacity of 8,000 vehicles, {nb('12 decks')}, {nb('232 m')} long, {nb('32 m')} wide and {nb('52 m')} high.</>}</p>
              <p className="small">{ro ? 'Sursa: Dacia Group' : 'Source: Dacia Group'}</p>
            </div>
            <div className="pair">
              <Picture name="a-ladybug" l={l} sizes="(max-width: 900px) 92vw, 46vw" />
              <Picture name="a-ladybug-remorchere" l={l} sizes="(max-width: 900px) 92vw, 46vw" />
            </div>
          </div>
        </article>
      </div>
    </>
  )
}
