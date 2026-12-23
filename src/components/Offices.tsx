import { BRAD, LANDLINE, MOBILE, MOBILE_TM, TIMISOARA } from '@content/company'

import { Mail, nb, Tel } from './Bits'

export const Offices = () => (
  <div className="offices">
    <section>
      <h2>Sediul central, Brad</h2>
      <p className="big"><Tel n={MOBILE} /><br /><Tel n={LANDLINE} /> <span className="small">tel./fax</span></p>
      <p><Mail /></p>
      <p>{nb(BRAD.street)}<br />{BRAD.town}</p>
      <p><a href={BRAD.map}>Vedeți pe hartă</a></p>
    </section>
    <section>
      <h2>Centrul operativ Timișoara</h2>
      <p className="big"><Tel n={MOBILE_TM} /></p>
      <p>{TIMISOARA.street}, {nb(TIMISOARA.detail)}<br />{TIMISOARA.town}</p>
      <p><a href={TIMISOARA.map}>Vedeți pe hartă</a></p>
    </section>
  </div>
)
