import React from 'react'
import type { Lang } from '../content'
import { CIF, IBAN, NAME } from '../facts'
import { Copy } from './Copy'

export const Bank = ({ lang }: { lang: Lang }) => {
  const labels: [string, string] = lang === 'ro' ? ['Copiază', 'Copiat'] : ['Copy', 'Copied']
  return (
    <dl className="bank">
      <div>
        <dt>{lang === 'ro' ? 'Beneficiar' : 'Account holder'}</dt>
        <dd>{NAME}</dd>
      </div>
      <div>
        <dt>IBAN</dt>
        <dd>
          {IBAN} <Copy labels={labels} value={IBAN.replace(/ /g, '')} what="IBAN" />
        </dd>
      </div>
      <div>
        <dt>{lang === 'ro' ? 'Cod fiscal' : 'Tax ID (CIF)'}</dt>
        <dd>
          {CIF} <Copy labels={labels} value={CIF} what={lang === 'ro' ? 'codul fiscal' : 'the tax ID'} />
        </dd>
      </div>
    </dl>
  )
}
