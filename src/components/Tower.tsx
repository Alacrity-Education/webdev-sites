'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { Shot } from '@/types'
import { useViewer, type ViewerText } from './Photos'
import { Picture } from './Picture'

export type TowerLevel = {
  id: string
  name: string
  storeys: number
  below?: boolean
  /** Share of the widest level, 0 to 1. */
  width: number
  short: string
  rows: { label: string; text: string }[]
  plan: Shot
}

/**
 * The building in section, one slab per storey, as wide as its usable area. Choosing a level shows its
 * plan and figures. Tabs pattern; #etajele-1-5 in the address opens that level.
 */
export const Tower: React.FC<{ levels: TowerLevel[]; start: string; label: string; t: ViewerText }> = ({ levels, start, label, t }) => {
  const [at, setAt] = useState(start)
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})
  const root = useRef<HTMLDivElement>(null)
  const viewer = useViewer(levels.map((l) => l.plan), t)

  useEffect(() => {
    const read = () => {
      const id = location.hash.slice(1)
      if (!levels.some((l) => l.id === id)) return
      setAt(id)
      requestAnimationFrame(() => root.current?.scrollIntoView())
    }
    read()
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [levels])

  const onKey = (e: React.KeyboardEvent) => {
    const i = levels.findIndex((l) => l.id === at)
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: levels.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const next = levels[(to + levels.length) % levels.length]!
    setAt(next.id)
    tabs.current[next.id]?.focus()
  }

  return (
    <div className="tower" ref={root}>
      <div aria-label={label} aria-orientation="vertical" className="tower-stack" onKeyDown={onKey} role="tablist">
        {levels.map((l) => (
          <button
            aria-controls={l.id}
            aria-selected={at === l.id}
            className={`slab${l.storeys === 1 ? ' slab-one' : ''}${l.below ? ' slab-below' : ''}`}
            id={`tab-${l.id}`}
            key={l.id}
            onClick={() => setAt(l.id)}
            ref={(el) => {
              tabs.current[l.id] = el
            }}
            role="tab"
            style={{ '--n': l.storeys, '--w': l.width } as React.CSSProperties}
            tabIndex={at === l.id ? 0 : -1}
            type="button"
          >
            <span>{l.name}</span>
            <span className="slab-area">{l.short}</span>
          </button>
        ))}
      </div>
      <div className="tower-panels">
        {levels.map((l, i) => (
          <div aria-labelledby={`tab-${l.id}`} className="level" hidden={at !== l.id} id={l.id} key={l.id} role="tabpanel">
            <a className="level-plan" href={l.plan.url} onClick={viewer.open(i)}>
              <Picture media={l.plan} />
              <span className="sr">, {t.enlarge}</span>
            </a>
            <div>
              <h3>{l.name}</h3>
              <dl className="rows">
                {l.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ))}
        <noscript>
          <style>{'.level[hidden]{display:grid!important}.level{margin-bottom:1.5rem}'}</style>
        </noscript>
      </div>
      {viewer.dialog}
    </div>
  )
}
