import React from 'react'
import type { Hero } from '@/types'
import { A, joined } from './Md'

/** Section through a treatment plant: used water comes in orange and leaves teal, the two colours of
 *  the logo. The basins stand side by side on wide screens and one under the other on phones. */
export const WaterPath: React.FC<NonNullable<Hero['flow']>> = ({ from, to, basins, more }) => (
  <div className="flow">
    <div className="wrap">
      <div className="flow-row">
        <p className="pipe pipe-in">{from}</p>
        <ol className="basins">
          {basins.map((b, i) => (
            <li className={`basin basin-${i + 1}`} key={b.title}>
              <div className="water">
                <strong>
                  {`${i + 1}.\u00a0${b.title}`}
                </strong>
                <span>{joined(b.text)}</span>
                {i === 1 && <i aria-hidden="true" className="bubbles" />}
              </div>
            </li>
          ))}
        </ol>
        <p className="pipe pipe-out">{to}</p>
      </div>
      <p className="flow-more">
        <A href={more.href}>{more.label}</A>
      </p>
    </div>
  </div>
)
