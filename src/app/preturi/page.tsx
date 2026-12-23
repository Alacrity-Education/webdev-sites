import React from 'react'
import { Missing, PageHead, PriceList, PriceNote, Tel } from '@/components/Bits'
import { points } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { geometry, labour, workshop } from '@/site/prices'

export const metadata = pageMeta(
  'Prețuri',
  'Prețurile publicate de Auto Variant pentru geometria roților, diagnoză și manopera la mecanică. Sunați înainte pentru prețul de azi.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Prețuri">
        <PriceNote />
        <p className="buttons">
          {points.map((p) => (
            <Tel className="button" key={p.id} to={p.phones[0]}>
              {p.name}:{' '}
            </Tel>
          ))}
        </p>
      </PageHead>
      <div className="wrap block two">
        <section id="geometrie">
          <h2>Geometria roților</h2>
          <PriceList caption="Prețuri la geometria roților, cu TVA" items={geometry} label="Mașina" />
          <p>Prețurile conțin TVA.</p>
        </section>
        <section id="atelier">
          <h2>Constatare, diagnoză, oră de lucru</h2>
          <PriceList caption="Prețuri la constatare, diagnoză și ora de manoperă, cu TVA" items={workshop} label="Lucrarea" />
          <p>Prețurile conțin TVA.</p>
          <Missing>prețurile la echilibrat, îndreptat și roluit jante, montare, azot și încărcare freon.</Missing>
        </section>
      </div>
      <section className="tint" id="manopera">
        <div className="wrap block">
          <h2>Manoperă mecanică, schimb de piese</h2>
          <p>Coloana „Buc.” arată numărul de bucăți, așa cum apare în lista firmei; „–” înseamnă că lista nu îl precizează.</p>
          <div className="labour">
            {labour.map((g) => (
              <table className="prices" key={g.title}>
                <caption>{g.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Piesa</th>
                    <th scope="col">
                      <abbr title="Bucăți">Buc.</abbr>
                    </th>
                    <th scope="col">Preț</th>
                  </tr>
                </thead>
                <tbody>
                  {g.rows.map(([name, pieces, price]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>
                        {pieces || (
                          <>
                            <span aria-hidden="true">–</span>
                            <span className="sr">nespecificat</span>
                          </>
                        )}
                      </td>
                      <td>{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
