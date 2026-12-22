import React from 'react'
import { PLACES, seats } from '../facts'
import { Ext } from './ui'

export const Places = () => (
  <ul className="places">
    {PLACES.map((p) => (
      <li id={p.id} key={p.id}>
        <div>
          <h3>{p.name}</h3>
          <p className="soft">{p.what}</p>
        </div>
        <p>
          {p.address}
          <br />
          <Ext href={p.map}>Vezi pe hartă</Ext>
        </p>
        <p>
          {p.seats ? seats(p.seats) : 'Birouri'}
          <br />
          {p.phone && <a href={p.phone.href}>{p.phone.label}</a>}
        </p>
      </li>
    ))}
  </ul>
)
