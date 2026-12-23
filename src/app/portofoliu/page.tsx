import React from 'react'
import { Head, Missing } from '@/components/Bits'
import { Works } from '@/components/Works'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Portofoliu: lucrări de gaze, apă și canal | Infra Plan',
  'Lucrările Infra Plan: execuție, proiectare, apă și canal și altele, cu localitatea și beneficiarul. Listă cu căutare.',
)

export default function Portfolio() {
  return (
    <>
      <Head title="Portofoliu">
        <p>Lucrările noastre, cu locul și beneficiarul.</p>
      </Head>
      <div className="wrap block portfolio">
        <Works />
        <Missing>fotografii de la lucrări și anii în care s-{'⁠'}au făcut.</Missing>
        <p className="small">
          Prescurtări din listă: S.F. - studiu de fezabilitate; P.T. - proiect tehnic; C.S. - caiet de sarcini; D.D.E. - detalii de execuție; SRM - stație de
          reglare-măsurare.
        </p>
      </div>
    </>
  )
}
