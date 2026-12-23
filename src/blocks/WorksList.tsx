import React from 'react'
import { FactList } from '@/components/FactList'
import { joined } from '@/components/Md'
import { Viewer } from '@/components/Viewer'
import { getGlobal } from '@/data/site'
import type { Works } from '@/types'

/** Every work: photos, place and the equipment installed, by kind of system. */
export const WorksList: React.FC = async () => {
  const { systems, works } = await getGlobal<Works>('works')
  return (
    <div className="wrap works">
      {works.map((w) => (
        <article className="work" id={w.id} key={w.id}>
          <Viewer name={w.name} photos={[w.cover, ...w.photos].map(({ id, alt, url, width, height }) => ({ id, alt, url, width, height }))} />
          <div className="stack-s">
            <h2>{joined(w.name)}</h2>
            <p>{joined(w.place)}</p>
            <FactList items={systems.filter((s) => w.systems[s.id]).map((s) => ({ label: s.label, value: w.systems[s.id]! }))} />
          </div>
        </article>
      ))}
    </div>
  )
}
