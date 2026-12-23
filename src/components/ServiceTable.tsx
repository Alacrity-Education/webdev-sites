import React from 'react'
import { points } from '@/site/company'

const [a, b] = points
/** The first point lists "Geometrie 3D", the second "Geometrie direcție": they stand on rows of their own. */
const all = [...new Set([...a.services.slice(0, 1), ...b.services.slice(0, 1), ...a.services.slice(3), 'Mecanică auto', 'Încărcare freon'])]

/** What each work point lists on the firm's page. */
export const ServiceTable = () => (
  <table className="services">
    <caption className="sr">Serviciile fiecărui punct de lucru</caption>
    <thead>
      <tr>
        <th scope="col">Serviciu</th>
        {points.map((p) => (
          <th key={p.id} scope="col">
            {p.name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {all.map((s) => (
        <tr key={s}>
          <th scope="row">{s}</th>
          {points.map((p) => (
            <td key={p.id}>
              {p.services.includes(s) ? (
                <>
                  <svg aria-hidden="true" height="18" viewBox="0 0 20 18" width="20">
                    <path d="M2 9.5l5.500 6L18 2.500" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  </svg>
                  <span className="sr">da</span>
                </>
              ) : (
                <span className="no">
                  <span aria-hidden="true">–</span>
                  <span className="sr">nu este în listă</span>
                </span>
              )}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
