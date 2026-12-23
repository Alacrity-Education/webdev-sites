import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { OTHER, SERVED } from './counties-map'

/** The counties served (Ilfov is too thin for its name, which stands below it, joined by a line): a list, and the same counties on a map with the company's own place marked. */
export const CountyMap: React.FC<{ title: string; id?: string; text: string[]; items: string[] }> = ({ title, id, text, items }) => (
  <section className="band tone-pale" id={id}>
    <div className="wrap map-grid">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <ul className="counties">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      <svg aria-label={`Harta județelor deservite: ${items.join(', ')}`} className="map" role="img" viewBox="0 0 456 428">
        <path className="map-other" d={OTHER} />
        {SERVED.map((c) => (
          <path className="map-served" d={c.d} key={c.name} />
        ))}
        {SERVED.map((c) => (
          <text className={c.name === 'Ilfov' ? 'map-beside' : undefined} key={c.name} x={c.x} y={c.y}>
            {c.name}
          </text>
        ))}
        <path className="map-lead" d="M52 316V337" />
        <circle cx="254" cy="173" r="6" />
      </svg>
    </div>
  </section>
)
