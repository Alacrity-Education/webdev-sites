import type { PhotoName } from '@content/photos'
import { nb, PageHead, Picture, RORO, Rows } from '@/components/Bits'
import { type Lang, url } from '@/site/pages'

const GALLERY: PhotoName[] = ['platou-de-sus', 'rampa-navei', 'pe-rampa', 'puntea-navei', 'furgonete', 'tren', 'siruri', 'cheu-si-rampa', 'intrare-in-port']

export function About({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Despre companie' : 'Company profile'} lead={ro ? `Romcargo Maritim este un operator portuar înființat în 2006. Avem în portul Constanța Sud-⁠Agigea un terminal de ${nb('71.000 m²')} și un cheu de ${nb('200 m')}.` : `Romcargo Maritim is a port operator founded in 2006. We have a terminal of ${nb('71,000 m²')} and a quay of ${nb('200 m')} in Constanța Sud-⁠Agigea port.`} />
      <div className="wrap tail split">
        <section>
          <h2>{ro ? 'Scurt istoric' : 'Brief history'}</h2>
          <Rows wide rows={ro ? [
            ['2006', `Compania începe un program de investiții pentru primul terminal ${RORO} dedicat din portul Constanța, destinat importatorilor și exportatorilor de autoturisme din România și din străinătate.`],
            ['2007', 'În a doua jumătate a anului sunt gata primele suprafețe.'],
            [nb('3 ianuarie 2008'), 'Începe activitatea, cu recepția primelor autoturisme Dacia-⁠Renault destinate exportului.'],
          ] : [
            ['2006', `The company starts an investment programme for the first dedicated ${RORO} terminal in Constanța port, for Romanian and foreign vehicle importers and exporters.`],
            ['2007', 'The first surfaces are built in the second half of the year.'],
            [nb('3 January 2008'), 'Work begins with the reception of the first Dacia-⁠Renault vehicles.'],
          ]} />
        </section>
        <section>
          <h2>{ro ? 'Cu cine am lucrat' : 'Who we have worked with'}</h2>
          <p>{ro ? 'Prin terminal au trecut importuri maritime de vehicule Ford, Peugeot, Citroën, Renault și Nissan și exporturi de vehicule Dacia, precum și vehicule în tranzit.' : 'The terminal has handled maritime imports of Ford, Peugeot, Citroën, Renault and Nissan vehicles and exports of Dacia vehicles, as well as vehicles in transit.'}</p>
          <p>{ro ? 'Printre clienți s-au numărat companiile de logistică Tradisa, Gefco, Lagermax, Omsan Logistics și Avtologistika LTD.' : 'Clients have included the logistics companies Tradisa, Gefco, Lagermax, Omsan Logistics and Avtologistika LTD.'}</p>
          <p>{ro ? <>Pentru situația actuală, <a href={url('contact', l)}>întrebați-⁠ne</a>.</> : <>For the current situation, please <a href={url('contact', l)}>ask us</a>.</>}</p>
        </section>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>{ro ? 'Galerie de imagini, 2008–2013' : 'Photo gallery, 2008–2013'}</h2>
          <div className="gallery">{GALLERY.map((name) => <Picture key={name} name={name} l={l} sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 30vw" />)}</div>
        </div>
      </section>
    </>
  )
}
