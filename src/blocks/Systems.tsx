import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Works } from '@/types'

/** One section per kind of system: what it covers and the works in which it was installed. */
export const Systems: React.FC = async () => {
  const { systems, works } = await getGlobal<Works>('works')
  return (
    <>
      {systems.map((s, i) => (
        <section className={`band${i % 2 ? '' : ' tone-pale'}`} id={s.id} key={s.id}>
          <div className="wrap system">
            <Captioned photo={s.photo} />
            <div className="stack-s">
              <h2>{s.label}</h2>
              <p>{joined(s.text)}</p>
              <h3>Lucrări din portofoliu</h3>
              <ul className="rows">
                {works
                  .filter((w) => w.systems[s.id])
                  .map((w) => (
                    <li key={w.id}>
                      <Link href={`/portofoliu#${w.id}`}>{joined(w.name)}</Link>
                      <span>{joined(w.systems[s.id]!)}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
