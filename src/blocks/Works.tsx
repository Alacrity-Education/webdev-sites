import React from 'react'
import { FactList, type Fact } from '@/components/FactList'
import { joined } from '@/components/Md'
import { type Phase, Phases } from '@/components/Phases'
import { Photos } from '@/components/Picture'
import type { Photo } from '@/types'

type Work = { id: string; title: string; facts: Fact[]; phases?: Phase[]; photos?: Photo[] }

/** The projects of the company, each with its published details and all its photos. */
export const Works: React.FC<{ works: Work[] }> = ({ works }) => (
  <>
    {works.map((w) => (
      <section className="band work" id={w.id} key={w.id}>
        <div className="wrap stack">
          <h2>{joined(w.title)}</h2>
          <FactList items={w.facts} />
          {w.phases && <Phases phases={w.phases} />}
          {w.photos && <Photos photos={w.photos} />}
        </div>
      </section>
    ))}
  </>
)
