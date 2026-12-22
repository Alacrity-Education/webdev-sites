import { Cover, Docs, PageHead, Pic } from '@/site/components/ui'
import { churches, photos, publications } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cercetare',
  'Cercetare și arhivare',
  'Campanii pe teren, studii, cărți, albume și filme despre cultura tradițională din județul Cluj.',
)

export default async function Research() {
  const [pics, pub, ch] = [await photos(), await publications(), await churches()]
  const studies = pub.carti.filter((c) => /Cultura tradițională|Viitorul|Semne/.test(c.title))
  return (
    <>
      <PageHead lead="Campanii pe teren, studii, cărți, albume și produse media." title="Cercetare și arhivare" />
      <section className="wrap band split">
        <div>
          <h2>În satele județului</h2>
          <p>
            Echipa Centrului merge pe teren în satele clujene și documentează obiceiuri, practici și forme de expresie
            păstrate în memoria comunităților. Printre temele cercetate: jocul satului, cositul fânului, seceratul,
            târgurile și clăcile.
          </p>
          <p>
            Din dialoguri cu localnicii, mărturii, fotografii și filmări se adună o arhivă despre viața la sat și despre
            felul în care s-⁠a schimbat.
          </p>
        </div>
        <figure>
          <Pic className="shot" photo={pics.paniceni} sizes="(min-width: 900px) 540px, 92vw" />
          <figcaption>Biserica de lemn din Păniceni, 1730. Foto: Nicu Cherciu</figcaption>
        </figure>
      </section>
      <section className="tint band">
        <div className="wrap">
          <h2>Proiecte</h2>
          <ul className="ways">
            <li>
              <h3>
                <a href="/cercetare/biserici-de-lemn">Biserici de lemn clujene</a>
              </h3>
              <p>{ch.length} de prezentări: istoric, arhitectură, pictură, patrimoniu și stare de conservare.</p>
            </li>
            <li>
              <h3>
                <a href="/cercetare/traditii-vii">Tradiții vii</a>
              </h3>
              <p>Locuri, oameni, obiceiuri, mărturii. Cercetare din 2022, cu expoziții virtuale.</p>
            </li>
            <li>
              <h3>
                <a href="/cercetare/pasi-prin-timp">Pași prin timp</a>
              </h3>
              <p>Cultura tradițională pentru tineri: ateliere, expoziție și o zi la Orman, în 2024.</p>
            </li>
          </ul>
        </div>
      </section>
      <section className="wrap band">
        <h2>Studii publicate</h2>
        <ul className="covers">
          {studies.map((s) => (
            <Cover item={s} key={s.href} />
          ))}
        </ul>
      </section>
      <section className="wrap band no-top">
        <h2>Filme de cercetare</h2>
        <Docs items={pub.video.slice(0, 4).map((v) => ({ label: v.title, href: v.href, note: v.sub }))} />
        <p className="more">
          <a href={`${OFFICIAL}/cercetare/`}>
            Toate articolele de cercetare<span aria-hidden="true">{'\u00a0'}↗</span>
            <span className="vh"> (pe alt site)</span>
          </a>
        </p>
      </section>
    </>
  )
}
