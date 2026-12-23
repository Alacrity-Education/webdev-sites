import { CallBand, Gap, PageHead, Pic, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { COMPANY, OFFICIAL } from '@content/site'

export const metadata = meta('Cine suntem', 'RIANA COM S.R.L., producător de articole funerare: sicrie complet echipate, respete și accesorii pentru magazinele de pompe funebre.', '/cine-suntem')

export default function Page() {
  return (
    <>
      <PageHead title="Cine suntem" lead="Riana este producător de articole funerare." />
      <div className="wrap section two">
        <div className="prose">
          <p>Lucrăm pentru magazinele de pompe funebre și pentru antreprenorii de servicii funerare.</p>
          <p>În catalog sunt <a href="/sicrie-complet-echipate">sicrie complet echipate</a> și <a href="/respete-sicriu">respete</a> (lenjerii pentru sicrie). Oferim și <a href="/manere-sicriu">accesorii</a>: mânere, crucifixe, cuie și șilduri.</p>
          <h2>Datele firmei</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>{COMPANY.name}</dd></div>
            <div><dt>CIF</dt><dd>{COMPANY.cif}</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>{COMPANY.reg}</dd></div>
          </dl>
          <Gap>povestea firmei, adresa și anul de la care se numără cei „20 de ani de experiență” anunțați pe site-ul oficial.</Gap>
        </div>
        <Pic name="oct-8" sizes="(min-width: 800px) 480px, 100vw" className="tall" />
      </div>
      <CallBand />
      <Source href={`${OFFICIAL}/`} label="Vedeți site-ul oficial" />
    </>
  )
}
