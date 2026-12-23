'use client'

import React, { useId } from 'react'

export type Option<T extends string | number> = { value: T; label: React.ReactNode; dot?: string }

/** One choice out of a few: radio buttons drawn as a row of buttons. */
export function Choice<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  className = '',
}: {
  legend: string
  options: Option<T>[]
  value: T
  onChange: (v: T) => void
  className?: string
}) {
  const name = useId()
  return (
    <fieldset className={`choice ${className}`}>
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value}>
            <input checked={o.value === value} name={name} onChange={() => onChange(o.value)} type="radio" />
            <span>
              {o.dot && <i style={{ background: o.dot }} />}
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
