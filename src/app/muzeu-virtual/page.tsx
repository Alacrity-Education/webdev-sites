import { Ext, PageHead } from '@/components/Parts'
import { getModels, type Model } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('muzeu-virtual')

/** „, modelul 2” la al doilea model cu același nume din aceeași mină. */
const twin = (list: Model[], i: number) => {
  const same = list.filter((m) => m.name === list[i]!.name)
  return same.length > 1 ? `, modelul ${same.indexOf(list[i]!) + 1}` : ''
}

export default async function Page() {
  const { items, source } = await getModels()
  const mines = new Map<string, Model[]>()
  for (const m of items) mines.set(m.mine, [...(mines.get(m.mine) ?? []), m])
  const groups = [...mines].sort((a, b) => Number(!a[0]) - Number(!b[0]) || b[1].length - a[1].length)
  return (
    <>
      <PageHead title="Muzeu virtual" lead="Minerale din colecție, scanate 3D. Le puteți roti și mări pe ecran.">
        <p className="actions">
          <a className="btn" href="#modele">Alegeți un mineral</a>
          <Ext className="btn btn-line" href="https://www.muzeuminbm.ro/tur.html">Tur virtual 360°</Ext>
        </p>
      </PageHead>
      <section className="section wrap split">
        <div className="prose">
          <p>Muzeul virtual s-a deschis la 7 februarie 2025. Pentru el au fost scanate 415 eșantioane, împreună cu firma Xplor3D.</p>
          <p>În expoziția permanentă, codurile QR de lângă exponate deschid aceleași modele pe telefon, cu realitate augmentată.</p>
        </div>
        <div className="prose">
          <p>Turul virtual vă plimbă prin sălile muzeului, în panorame de 360°. Este realizat de Marin Giurgiu.</p>
        </div>
      </section>
      <section className="section band" id="modele">
        <div className="wrap">
          <h2>{items.length} de modele 3D, pe mine</h2>
          <p>Fiecare nume deschide modelul pe platforma Xplor3D.</p>
          <div className="models">
            {groups.map(([mine, list]) => (
              <section key={mine}>
                <h3>{!mine ? 'Fără mină precizată' : mine === 'Țibleș' ? mine : `Mina ${mine}`}</h3>
                <ul>{list.map((m, i) => <li key={m.url}><Ext href={m.url}>{m.name}{twin(list, i)}</Ext></li>)}</ul>
              </section>
            ))}
          </div>
          <p className="muted source"><Ext href={source}>Muzeul virtual, pe site-ul oficial</Ext></p>
        </div>
      </section>
    </>
  )
}
