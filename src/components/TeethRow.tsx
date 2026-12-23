import React from 'react'

/** The upper row of the tooth chart on the laboratory's own order sheet, with the teeth of one case filled in. */
const UPPER = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28']

export const TeethRow: React.FC<{ teeth: string[] }> = ({ teeth }) =>
  teeth.length ? (
    <span aria-label={`Arcada superioară, ${teeth.length > 1 ? 'dinții' : 'dintele'} ${teeth.join(', ')}`} className="teeth" role="img">
      {UPPER.map((t) => (
        <span className={`t${t[1]}`} data-on={teeth.includes(t) || undefined} key={t}>
          <i />
          <b>{teeth.includes(t) ? t : ''}</b>
        </span>
      ))}
    </span>
  ) : null
