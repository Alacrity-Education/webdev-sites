import { Ext, PageHead } from '@/site/components/ui'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/avertizori-in-interes-public',
  'Avertizori în interes public',
  'Cum raportezi o încălcare a legii la Centrul Județean de Cultură Dâmbovița, conform Legii 361/2022.',
)

export default function Whistleblowers() {
  return (
    <>
      <PageHead
        lead="Cum raportezi o încălcare a legii petrecută în cadrul centrului, conform Legii 361/2022."
        title="Avertizori în interes public"
      />
      <div className="wrap band docs">
        <section>
          <h2>Persoana responsabilă</h2>
          <p>
            Anca Anghel, referent. Primește, înregistrează și examinează raportările. Canalele interne se folosesc primele,
            apoi cele externe.
          </p>
        </section>
        <section>
          <h2>Raportare la centru</h2>
          <dl className="pairs">
            <div>
              <dt>Pe hârtie</dt>
              <dd>
                În plic sigilat, cu mențiunea „Raportare privind încălcări ale legii”. Registratura nu deschide plicul: îi dă
                număr și îl trimite persoanei responsabile.
              </dd>
            </div>
            <div>
              <dt>Electronic</dt>
              <dd>
                La avertizor.integritate@cjcd.ro, cu formularul de pe{' '}
                <Ext href={`${OFFICIAL}/avertizori-in-interes-public`}>pagina oficială</Ext>.
              </dd>
            </div>
            <div>
              <dt>Față în față</dt>
              <dd>
                La cererea ta, printr-o întâlnire. Se întocmește un proces-verbal, dacă ești de acord, pe care îl poți verifica
                și corecta înainte de semnare.
              </dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>Canale externe</h2>
          <ul className="rows">
            <li>
              <Ext href="https://antifrauda.gov.ro/w/sesizeaza-un-caz-de-frauda-cu-fonduri-europene/">
                Departamentul pentru Luptă Antifraudă
              </Ext>
            </li>
            <li>
              <Ext href="https://fns.olaf.europa.eu/main_ro.htm">Oficiul European de Luptă Antifraudă</Ext>
            </li>
            <li>
              <Ext href="https://integritate.eu/">Agenția Națională de Integritate</Ext>
            </li>
          </ul>
        </section>
        <section>
          <h2>Ghid și lege</h2>
          <ul className="rows">
            <li>
              <Ext href="https://bibnat.ro/wp-content/uploads/2025/01/GHID-PRACTIC-PENTRU-AVERTIZORII-IN-INTERES-PUBLIC.pdf">
                Ghid practic pentru avertizorii în interes public
              </Ext>
            </li>
            <li>
              <Ext href="https://eur-lex.europa.eu/legal-content/RO/TXT/PDF/?uri=CELEX:32019L1937">
                Directiva (UE) 2019/1937
              </Ext>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/avertizori-in-interes-public`}>Lista completă a actelor normative</Ext>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}
