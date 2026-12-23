import { PHONE } from '@content/company'
import { DEPARTURES } from '@content/transport'

import { Tel } from './Bits'

/** Three kinds of load, each with its route. Used on the home page and on the transport page. */
export const Departures = () => (
  <>
    <p className="confirm">Confirmați telefonic ziua plecării și locul disponibil: <Tel n={PHONE} />.</p>
    <dl className="departures">
      {DEPARTURES.map((d) => (
        <div key={d.name}>
          <dt>{d.name}</dt>
          <dd className="route">{d.route.map((r) => <span key={r}>{r}</span>)}</dd>
          <dd>{d.text}</dd>
        </div>
      ))}
    </dl>
  </>
)
