import { Ext, Figure, PageHead } from '@/site/components/ui'
import { documents, photo } from '@/site/content'
import { MANAGER_CV } from '@/site/team'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/centrul-cultural',
  'Despre Centrul Cultural',
  'Ce este Centrul Cultural Municipal Râmnicu Vâlcea, cum s-a format în 2026 și ce instituții cuprinde.',
)

export default async function About() {
  const [stage, docs] = [await photo(2), await documents()]
  const hcl = docs.organizare.find((d) => d.label.startsWith('Hotărârea'))!.href
  const rof = docs.organizare[0]!.href
  return (
    <>
      <PageHead
        lead="Din 2026, Filarmonica „Ion Dumitrescu”, Teatrul Ariel și Cinema Geo Saizescu fac parte din aceeași instituție."
        title="Despre Centrul Cultural"
      />
      <section className="band">
        <div className="wrap split">
          <div className="prose">
            <h2>Ce este</h2>
            <p>
              Centrul Cultural Municipal Râmnicu Vâlcea este o instituție publică de cultură, de
              spectacole și concerte, în subordinea Consiliului Local. Este finanțat de la bugetul
              local și din venituri proprii.
            </p>
            <p>
              Lucrează prin trei structuri: <a href="/filarmonica">Filarmonica „Ion Dumitrescu”</a>,{' '}
              <a href="/teatrul-ariel">Teatrul Ariel</a> și{' '}
              <a href="/cinema">Cinema Geo Saizescu</a>. Repertoriul și proiectele fiecăreia le
              stabilește Centrul.
            </p>
            <p>
              Manager: Prof. Petruț Constantinescu (<Ext href={MANAGER_CV}>CV, PDF</Ext>).{' '}
              <a href="/echipa-ccm">Vezi echipa</a>
            </p>
          </div>
          <Figure photo={stage} sizes="(min-width: 900px) 560px, 92vw" />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Cum s-⁠a format</h2>
            <dl className="steps">
              <div>
                <dt>23 decembrie 2025</dt>
                <dd>
                  Consiliul Local aprobă <Ext href={hcl}>Hotărârea nr. 378</Ext>: Filarmonica preia
                  Teatrul Municipal „Ariel” și își schimbă numele.
                </dd>
              </div>
              <div>
                <dt>1 ianuarie 2026</dt>
                <dd>Numele nou: Centrul Cultural Municipal Râmnicu Vâlcea.</dd>
              </div>
              <div>
                <dt>28 februarie 2026</dt>
                <dd>
                  Reorganizarea produce efecte, iar activitatea și personalul teatrului trec la
                  Centru.
                </dd>
              </div>
              <div>
                <dt>1 septembrie 2026</dt>
                <dd>
                  Data <Ext href={rof}>regulamentului de organizare și funcționare</Ext> publicat
                  acum.
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Ce își propune</h2>
            <ul className="rows">
              <li>Dezvoltarea repertoriului și a producției culturale</li>
              <li>Un public mai larg și mai divers</li>
              <li>Colaborare internațională</li>
              <li>Digitalizarea instituției</li>
              <li>Atragerea de finanțări nerambursabile</li>
              <li>O folosire mai bună a resurselor</li>
            </ul>
            <p className="soft">Obiectivele generale din regulament, articolul 1.</p>
          </div>
        </div>
      </section>
    </>
  )
}
