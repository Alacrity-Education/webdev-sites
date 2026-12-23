import { GATE_MAP } from '@content/company'
import { AccessMap, PageHead, Picture } from '@/components/Bits'
import type { Lang } from '@/site/pages'

export function Maps({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Hărți și planuri' : 'Maps and plans'} lead={ro ? 'Terminalul este la Dana PL6, la 200 m de Poarta 10 a portului Constanța Sud-⁠Agigea.' : 'The terminal is at berth PL6, 200 m from Gate 10 of Constanța Sud-⁠Agigea port.'} />
      <section className="wrap tail split split-map">
        <div>
          <h2>{ro ? 'Drumul de acces' : 'Access road'}</h2>
          <ol className="list">
            {(ro ? ['Mergeți pe DN39 spre Mangalia și treceți canalul la Agigea.', 'La Eforie Nord ieșiți pe DN39A.', 'Urmați DN39A până la Poarta 10 a portului.', 'De la poartă mai sunt 200 m până la terminal.'] : ['Take road DN39 towards Mangalia and cross the canal at Agigea.', 'At Eforie Nord, leave it for DN39A.', 'Follow DN39A to Gate 10 of the port.', 'From the gate it is 200 m to the terminal.']).map((x) => <li key={x}>{x}</li>)}
          </ol>
          <p><a href={GATE_MAP}>{ro ? 'Poarta 10 pe OpenStreetMap' : 'Gate 10 on OpenStreetMap'}</a></p>
        </div>
        <AccessMap l={l} />
      </section>
      <section className="band">
        <div className="wrap section">
          <h2>{ro ? 'Harta portului Constanța' : 'Constanța port map'}</h2>
          <p>{ro ? 'Terminalul Romcargo Maritim este marcat cu roșu, în partea de sud a portului.' : 'The Romcargo Maritim terminal is marked in red, in the southern part of the port.'}</p>
          <a className="plan" href="/images/plan-port-1169.webp"><Picture name="plan-port" l={l} sizes="92vw" /></a>
          <p className="more"><a href="/images/plan-port-1169.webp">{ro ? 'Deschideți harta la dimensiune mare' : 'Open the map in full size'}</a></p>
        </div>
      </section>
    </>
  )
}
