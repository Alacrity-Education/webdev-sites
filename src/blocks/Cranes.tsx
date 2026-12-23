import React from 'react'
import { FactList } from '@/components/FactList'
import { Picture } from '@/components/Picture'
import { Reach } from '@/components/Reach'
import { getGlobal } from '@/data/site'
import type { Crane } from '@/types'

const ro = (n: number) => String(n).replace('.', ',')

/** Every crane with its photo, all published data and a drawing of its working limits. */
export async function Cranes({ note }: { note: string }) {
  const { items } = await getGlobal<{ items: Crane[] }>('cranes')
  const span = Math.max(...items.map((c) => c.far.radius))
  return items.map((c) => (
    <section className="band crane" id={c.id} key={c.id}>
      <div className="wrap crane-grid">
        <div className="crane-data">
          <div className="crane-head">
            <Picture media={c.image} />
            <h2>{c.name}</h2>
          </div>
          <FactList
            items={[
              { label: 'La raza minimă', value: `**${ro(c.near.load)} t** (Qmax)\nrază ${c.near.radius} m, lungime braț ${c.boom} m` },
              { label: 'La raza maximă', value: `**${ro(c.far.load)} t** (Qmax)\nrază ${c.far.radius} m, lungime braț ${c.boom} m` },
              { label: 'Dimensiuni de gabarit', value: `${c.size} (L x l x h)` },
              { label: 'Lățime de calare', value: c.support },
            ]}
          />
        </div>
        <figure>
          <Reach
            crane={c}
            span={span}
            title={`Schema macaralei ${c.name}: cu brațul de ${c.boom} m ridică ${ro(c.near.load)} t la raza de ${c.near.radius} m și ${ro(c.far.load)} t la raza de ${c.far.radius} m.`}
          />
          <figcaption>{note}</figcaption>
        </figure>
      </div>
    </section>
  ))
}
