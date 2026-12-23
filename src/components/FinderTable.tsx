'use client'
import React, { useState } from 'react'
import type { Model } from '@/types'
import { maxLoad } from '@/utilities/models'
import { ModelTable } from './ModelTable'

const LOADS = [0, 100, 150, 200, 300]
const WHEELS = ['', 'pneumatic', 'AIRLEX', 'Airelastik']
const WHEEL_NAMES: Record<string, string> = { '': 'Oricare', pneumatic: 'Pneumatice', AIRLEX: 'AIRLEX (poliuretan)', Airelastik: 'Airelastik (masive)' }

function Choice<T extends string | number>({ label, options, value, name, onChange }: { label: string; options: T[]; value: T; name: (v: T) => string; onChange: (v: T) => void }) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <button aria-pressed={o === value} key={o} onClick={() => onChange(o)} type="button">
            {name(o)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

/** All models in one table, filtered by load and wheels. Without scripts the whole table shows. */
export const FinderTable: React.FC<{ models: Model[]; links: Record<string, string> }> = ({ models, links }) => {
  const [load, setLoad] = useState(0)
  const [wheel, setWheel] = useState('')
  const found = models.filter((m) => maxLoad(m) >= load && (!wheel || m.type === wheel))
  return (
    <div className="stack">
      <div className="choices">
        <Choice label="Sarcină de cel puțin" name={(v) => (v ? `${v}\u00a0kg` : 'Oricare')} onChange={setLoad} options={LOADS} value={load} />
        <Choice label="Roți" name={(v) => WHEEL_NAMES[v]!} onChange={setWheel} options={WHEELS} value={wheel} />
      </div>
      <p aria-live="polite" className="count">
        {found.length === 0 ? 'Niciun model nu se potrivește. Alegeți o sarcină mai mică sau alte roți.' : found.length === 1 ? 'Un model' : `${found.length}${found.length >= 20 ? ' de' : ''} modele`}
      </p>
      {found.length > 0 && <ModelTable caption="Modelele Expresso, cu date tehnice" links={links} models={found} />}
    </div>
  )
}
