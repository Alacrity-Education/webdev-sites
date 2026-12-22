import React from 'react'
import { FESTIVALS } from '../facts'
import { Todo } from './ui'

export const Festivals = () => (
  <ul className="fests">
    {FESTIVALS.map((f) => (
      <li key={f.name}>
        <h3>{f.href ? <a href={f.href}>{f.name}</a> : f.name}</h3>
        <p>{f.kind}</p>
        <p className="fest-date">
          {f.date ? (
            <>
              {f.last}
              <br />
              {f.date}
            </>
          ) : (
            <Todo>data ultimei ediții</Todo>
          )}
        </p>
      </li>
    ))}
  </ul>
)
