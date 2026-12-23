import { COUNTRIES } from '@content/company'

import { Confirm, Year } from './Bits'

/** Countries served, as a map and as a list. The map is drawn from Natural Earth (public domain). */
export const Routes = () => (
  <div className="routes">
    <div>
      <h2>Rute internaționale <Year /></h2>
      <p>Din România spre:</p>
      <ul>{COUNTRIES.map((c) => <li key={c}>{c}</li>)}</ul>
      <Confirm>Rutele se pot schimba.</Confirm>
    </div>
    <img src="/brand/harta-rute.svg" width={960} height={680} loading="lazy" alt="Harta Europei: țările din listă sunt colorate în roșu, România în gri închis, cu un punct la Brad" />
  </div>
)
