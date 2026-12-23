import { PHONE } from '@content/company'
import type { Lang } from '@/site/pages'

import { Mail, Tel } from './Bits'

/** Closing band: how to get an offer. */
export const Quote = ({ l }: { l: Lang }) => (
  <section className="quote">
    <div className="wrap">
      <h2>{l === 'ro' ? 'Cereți o ofertă' : 'Request a quote'}</h2>
      <p>{l === 'ro' ? 'Spuneți-⁠ne ce vehicule aveți, câte sunt și încotro merg.' : 'Tell us which vehicles you have, how many, and where they are going.'}</p>
      <p className="quote-ways"><Tel n={PHONE} /> <Mail /></p>
    </div>
  </section>
)
