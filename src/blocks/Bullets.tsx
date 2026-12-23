import React from 'react'
import { Md } from '@/components/Md'

/** A list marked with the crest's shield. */
export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
