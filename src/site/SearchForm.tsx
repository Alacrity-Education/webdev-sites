import React from 'react'
import { getRegister } from './content'

/** The front page's search: a plain form that opens the register with the choice in the address. */
export async function SearchForm() {
  const { counties } = await getRegister()
  return (
    <form action="/executori" className="search" method="get" role="search">
      <div className="field">
        <label htmlFor="h-i">Judecătoria</label>
        <select id="h-i" name="instanta" defaultValue="">
          <option value="">Toate judecătoriile</option>
          {counties.map((c) => (
            <optgroup key={c.name} label={`Județul ${c.name}`}>
              {c.courts.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="h-q">Numele executorului (opțional)</label>
        <input id="h-q" name="q" type="search" autoComplete="off" />
      </div>
      <button className="button" type="submit">
        Caută în tablou
      </button>
    </form>
  )
}
