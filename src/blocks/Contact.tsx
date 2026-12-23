import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'

/** Everything the firm publishes to be reached by. */
export const Contact: React.FC = async () => {
  const c = await getGlobal<Company>('company')
  return (
    <div className="wrap contact">
      <dl>
        <div>
          <dt>Mobil</dt>
          <dd className="big">
            <a href={tel(c.mobile)}>{c.mobile}</a>
          </dd>
        </div>
        <div>
          <dt>Telefon și fax</dt>
          <dd className="big">
            <a href={tel(c.landline)}>{c.landline}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd className="big">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {c.legalName}
            <br />
            {joined(c.street)}, {c.town}
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            {joined(c.hours)}. {c.hoursNote}
          </dd>
        </div>
      </dl>
      <div className="form-card">
        <h2>Ne puteți scrie și prin formular</h2>
        <p>Formularul firmei cere numele, telefonul, adresa de e-mail, subiectul și mesajul.</p>
        <p>Pentru o estimare, spuneți ce spațiu aveți, ce suprafață are și cât de des doriți curățenie.</p>
        <p className="actions">
          <A className="btn" href={c.form}>
            Deschideți formularul
          </A>
        </p>
      </div>
    </div>
  )
}
