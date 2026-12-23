'use client'
import React, { useEffect, useMemo, useState } from 'react'

type Data = { c: [string, string][]; p: [string, string, number, string][] }
const SHOP = 'https://www.romservice.ro/'
const STEP = 40

/** Lower case, no diacritics, only letters and digits. */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const rezultate = (n: number) => (n === 1 ? 'Un produs găsit' : `${n}${n % 100 >= 20 || (n && n % 100 === 0) ? ' de' : ''} produse găsite`)

export const ProductSearch: React.FC<{ phone: string; phoneHref: string }> = ({ phone, phoneHref }) => {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(STEP)

  useEffect(() => {
    setQ(new URLSearchParams(window.location.search).get('q') ?? '')
    fetch('/cautare.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setData)
      .catch(() => setFailed(true))
  }, [])

  // One string per product with its words, and the same without spaces, so "HB 600" and "HB600" both match.
  const index = useMemo(
    () =>
      data?.p.map((p) => {
        const words = plain(`${p[0]} ${p[1]} ${data.c[p[2]]![0]}`)
        return `${words} ${words.replace(/ /g, '')}`
      }),
    [data],
  )
  const found = useMemo(() => {
    const words = plain(q).split(' ').filter(Boolean)
    if (!data || !index || words.join('').length < 2) return null
    return data.p.filter((_, i) => words.every((w) => index[i]!.includes(w)))
  }, [data, index, q])

  const change = (v: string) => {
    setQ(v)
    setShown(STEP)
    window.history.replaceState(null, '', v ? `?q=${encodeURIComponent(v)}` : window.location.pathname)
  }

  return (
    <div className="wrap product-search">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Denumire, cod sau marcă</label>
        <div className="search-row">
          <input autoComplete="off" id="q" name="q" onChange={(e) => change(e.target.value)} placeholder="de exemplu HB600 sau degresant" type="search" value={q} />
        </div>
      </form>
      <p aria-live="polite" className="search-count">
        {failed ? (
          'Căutarea nu s-a încărcat. Reîncărcați pagina sau alegeți o categorie din Magazin.'
        ) : !data ? (
          'Se încarcă lista de produse…'
        ) : !found ? (
          'Scrieți cel puțin două litere sau cifre.'
        ) : found.length ? (
          rezultate(found.length)
        ) : (
          <>
            Niciun produs nu se potrivește. Încercați un singur cuvânt sau sunați la <a href={phoneHref}>{phone}</a>.
          </>
        )}
      </p>
      {found && found.length > 0 && data && (
        <>
          <ul className="results">
            {found.slice(0, shown).map((p) => (
              <li key={p[3]}>
                <p className="result-name">
                  <a href={SHOP + p[3]}>
                    {p[0]}
                    <span aria-hidden="true" className="ext">
                      {'⁠ ↗'}
                    </span>
                    <span className="sr"> (fișa produsului, pe alt site)</span>
                  </a>
                </p>
                <p className="code">{p[1]}</p>
                <p className="result-cat">
                  <a href={data.c[p[2]]![1]}>{data.c[p[2]]![0]}</a>
                </p>
              </li>
            ))}
          </ul>
          {found.length > shown && (
            <button className="btn btn-line" onClick={() => setShown(shown + STEP)} type="button">
              Arătați încă {Math.min(STEP, found.length - shown)}
            </button>
          )}
        </>
      )}
    </div>
  )
}
