'use client'
import React, { useEffect, useState } from 'react'
import type { Kind } from '@/i18n'
import type { ProjectWords } from './Projects'

type Strings = {
  filter: string
  all: string
  shown: string
  other: string
  client: string
  period: string
  partners: string
  funding: string
  more: string
  moreRomanian: string
  kinds: Record<Kind, string>
}

/** Without JavaScript the whole list is there; the filter only hides rows. */
export const ProjectList: React.FC<{ items: ProjectWords[]; t: Strings; external: string }> = ({ items, t, external }) => {
  const [kind, setKind] = useState<Kind | null>(null)

  // A link to one project (#zero-birocratie) opens it.
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (!(el instanceof HTMLDetailsElement)) return
      setKind(null)
      el.open = true
      requestAnimationFrame(() => el.scrollIntoView())
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  const shown = items.filter((p) => !kind || p.kind === kind)
  const years = [...new Set(items.map((p) => p.end))].filter((y) => shown.some((p) => p.end === y))
  const kinds = [null, ...(Object.keys(t.kinds) as Kind[])]
  return (
    <div className="projects">
      <div aria-label={t.filter} className="filter" role="group">
        {kinds.map((k) => (
          <button aria-pressed={k === kind} key={k ?? 'all'} onClick={() => setKind(k)} type="button">
            {k ? t.kinds[k] : t.all}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="count">
        {t.shown} {shown.length}
      </p>
      {years.map((year) => (
        <section className="year" key={year}>
          <h3>{year || t.other}</h3>
          <div>
            {shown
              .filter((p) => p.end === year)
              .map((p) => (
                <details id={p.id} key={p.id}>
                  <summary>
                    <span className="p-title">{p.title}</span>
                    <span className="p-client">{p.client}</span>
                  </summary>
                  <div className="p-body">
                    <p>{p.text}</p>
                    <dl>
                      {(
                        [
                          [t.period, p.period],
                          [t.partners, p.partners],
                          [t.funding, p.funding],
                          p.value,
                        ] as const
                      ).map(
                        ([label, value]) =>
                          value && (
                            <div key={label}>
                              <dt>{label}</dt>
                              <dd>{value}</dd>
                            </div>
                          ),
                      )}
                    </dl>
                    <p>
                      <a href={p.href}>
                        {p.romanian ? t.moreRomanian : t.more}
                        <span aria-hidden="true" className="ext">
                          {'\u2060\u00a0↗'}
                        </span>
                        <span className="sr"> ({external})</span>
                      </a>
                    </p>
                  </div>
                </details>
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
