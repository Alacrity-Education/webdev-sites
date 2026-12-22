import { Ext, Hex, PageHead, Photo } from '@/components/Parts'
import { getPermanent } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('expozitia-permanenta')

export default async function Page() {
  const { sections, source } = await getPermanent()
  return (
    <>
      <PageHead title="Expoziția permanentă" lead="Peste 1.000 de eșantioane din aflorimentele și minele din zona Baia Mare și din nord-vestul României, în patru secțiuni.">
        <ul className="jump">
          {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}><Hex small>{s.range}</Hex>{s.title}</a></li>)}
        </ul>
      </PageHead>
      {sections.map((s, n) => (
        <section key={s.id} id={s.id} className={n % 2 ? 'section band' : 'section'}>
          <div className="wrap">
            <div className="split room-head">
              <div>
                <h2>{s.title}</h2>
                <p className="muted">{s.floor === 'Etaj' ? 'La etaj' : `La parter, vitrinele ${s.range}`}</p>
                {s.text.map((t) => <p key={t}>{t}</p>)}
                {s.quote && <blockquote><p>„{s.quote.text}”</p><footer>{s.quote.by}</footer></blockquote>}
                {s.id === 'flori-de-mina' && (
                  <p className="actions"><a className="btn btn-line" href="/galerie">Fotografii cu flori de mină</a></p>
                )}
              </div>
              <figure><Photo img={s.image} /><figcaption>{s.image.alt}</figcaption></figure>
            </div>
            {s.cases.length > 0 && (
              <ol className="cases">
                {s.cases.map((c) => (
                  <li key={c.no}>
                    <Hex>{c.no}</Hex>
                    <div>
                      <h3><span className="sr">{c.no.includes('–') ? 'Vitrinele' : 'Vitrina'} {c.no}: </span>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {s.cases.some((c) => c.image) && (
              <div className="strip">
                {s.cases.filter((c) => c.image).map((c) => <figure key={c.no}><Photo img={c.image!} /><figcaption>{c.no.includes('–') ? 'Vitrinele' : 'Vitrina'} {c.no}: {c.title}</figcaption></figure>)}
              </div>
            )}
          </div>
        </section>
      ))}
      <section className="section wrap">
        <p className="muted source">Sursa: <Ext href={source}>pagina oficială</Ext>, unde fiecare vitrină este descrisă pe larg.</p>
      </section>
    </>
  )
}
