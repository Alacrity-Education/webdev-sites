'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import type { Specimen } from '@/site/data'

const FIRST = 24
const counted = (items: Specimen[], of: (s: Specimen) => string[]) => {
  const n = new Map<string, number>()
  for (const s of items) for (const k of new Set(of(s))) n.set(k, (n.get(k) ?? 0) + 1)
  return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ro'))
}

/** Eșantioanele, filtrate după mineral și mină; se măresc într-un <dialog>. */
export function Gallery({ items }: { items: Specimen[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [mineral, setMineral] = useState('')
  const [mine, setMine] = useState('')
  const [full, setFull] = useState(false)
  const [i, setI] = useState<number | null>(null)
  const minerals = useMemo(() => counted(items, (s) => s.minerals), [items])
  const mines = useMemo(() => counted(items, (s) => [s.mine]), [items])

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const m = q.get('mineral')
    const w = q.get('mina')
    if (m && minerals.some(([k]) => k === m)) setMineral(m)
    if (w && mines.some(([k]) => k === w)) setMine(w)
  }, [minerals, mines])

  const found = items.filter((s) => (!mineral || s.minerals.includes(mineral)) && (!mine || s.mine === mine))
  const shown = full || mineral || mine ? found : found.slice(0, FIRST)
  const move = (d: number) => setI((n) => ((n ?? 0) + d + shown.length) % shown.length)
  const current = i === null ? undefined : shown[i]
  const about = (s: Specimen) => [`mina ${s.mine}`, s.size, s.detail && 'detaliu'].filter(Boolean).join(', ')

  return (
    <>
      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <label>
          Mineral
          <select value={mineral} onChange={(e) => setMineral(e.target.value)}>
            <option value="">Toate mineralele</option>
            {minerals.map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
          </select>
        </label>
        <label>
          Mina
          <select value={mine} onChange={(e) => setMine(e.target.value)}>
            <option value="">Toate minele</option>
            {mines.map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
          </select>
        </label>
        <p aria-live="polite">{found.length === 1 ? 'O fotografie' : `${found.length}${found.length > 19 ? ' de' : ''} fotografii`}</p>
      </form>
      {found.length === 0 && <p>Nu există fotografii cu acest mineral din această mină. Alegeți altă mină.</p>}
      <ul className="gallery">
        {shown.map((s, n) => (
          <li key={s.n}>
            <button
              type="button"
              onClick={() => {
                setI(n)
                dialog.current?.showModal()
              }}
            >
              <img src={s.url} alt="" width={s.width} height={s.height} loading="lazy" />
              <strong>{s.name}</strong>
              <span>{about(s)}</span>
              <span className="sr">, mărește fotografia</span>
            </button>
          </li>
        ))}
      </ul>
      {shown.length < found.length && (
        <p className="actions"><button type="button" className="btn btn-line" onClick={() => setFull(true)}>Arată toate cele {found.length} de fotografii</button></p>
      )}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Fotografie mărită"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {current && (
          <figure>
            <img src={current.url} alt={`${current.name}, ${about(current)}`} width={current.width} height={current.height} />
            <figcaption aria-live="polite">
              <strong>{current.name}</strong>
              {about(current)} ({i! + 1} din {shown.length})
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button type="button" className="btn btn-line" onClick={() => move(-1)}>Înapoi</button>
          <button type="button" className="btn btn-line" onClick={() => move(1)}>Înainte</button>
          <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>Închide</button>
        </div>
      </dialog>
    </>
  )
}
