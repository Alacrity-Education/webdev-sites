'use client'
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

import './combobox.css'

type Hit = { text: string; from: number; to: number }
type Group = { label?: string; hits: Hit[] }

/** Letters of a name without case, accents and punctuation, each with its place in the name. "â" can also be typed "i" (older spelling). */
const letters = (s: string) => {
  const out: { c: string; alt: string; at: number }[] = []
  s.normalize('NFC').split('').forEach((raw, at) => {
    const c = raw.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    if (/^[a-z0-9]$/.test(c)) out.push({ c, alt: /â/i.test(raw) ? 'i' : c, at })
    else if (out.length && out.at(-1)!.c !== ' ') out.push({ c: ' ', alt: ' ', at })
  })
  if (out.at(-1)?.c === ' ') out.pop()
  return out
}

/** Where the typed letters stand in a name: at the start of a word if possible, otherwise inside one.
 *  Remarks in brackets, "Popeni (între …)", count only when the name was typed from its start. */
const locate = (text: string, typed: string) => {
  const q = letters(typed)
  const t = letters(text)
  const bracket = text.indexOf(' (')
  const fits = (i: number) => i + q.length <= t.length && q.every((l, n) => l.c === t[i + n]!.c || l.c === t[i + n]!.alt)
  const places = t.flatMap((_, i) => (fits(i) && (i === 0 || bracket < 0 || t[i]!.at < bracket) ? [i] : []))
  if (!q.length || !places.length) return null
  const word = places.find((i) => i === 0 || t[i - 1]!.c === ' ')
  const i = word ?? places[0]!
  return { from: t[i]!.at, to: t[i + q.length - 1]!.at + 1, atWord: word !== undefined }
}

const all = (options: string[]): Hit[] => options.map((text) => ({ text, from: 0, to: 0 }))

function Name({ text, from, to }: Hit) {
  const cut = text.indexOf(' (')
  const end = cut < 0 ? text.length : cut
  const stop = Math.min(to, end)
  return (
    <span>
      {text.slice(0, from)}{stop > from && <mark>{text.slice(from, stop)}</mark>}{text.slice(Math.max(from, stop), end)}
      {cut >= 0 && <small>{text.slice(cut)}</small>}
    </span>
  )
}

/**
 * Text field with a list of suggestions (WAI-ARIA combobox with a listbox). Anything can be typed; the list only helps.
 * `match` gives the options that a typed text means. `first` are options to offer before the others, under their own heading.
 */
export function Combobox({ label, value, onChange, options, first, firstLabel, restLabel, match, placeholder, none }: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  first?: string[]
  firstLabel?: string
  restLabel?: string
  match: (typed: string) => string[]
  placeholder?: string
  /** Shown when nothing in the list fits the typed text. */
  none: string
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false) // the full list is shown until something is typed
  const [active, setActive] = useState(-1)
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const before = useRef('') // last valid value, for Escape
  const away = useRef(false)

  const meant = match(value)
  const chosen = options.includes(value) ? value : meant.length === 1 ? meant[0]! : null

  const split = (hits: Hit[]): Group[] => first?.length
    ? [
        { label: firstLabel, hits: hits.filter((h) => first.includes(h.text)) },
        { label: restLabel, hits: hits.filter((h) => !first.includes(h.text)) },
      ]
    : [{ hits }]
  let groups: Group[] = []
  if (open && (!typing || !value.trim())) groups = split(all(options))
  else if (open) {
    const starts: Hit[] = []
    const inside: Hit[] = []
    options.forEach((text) => {
      const at = locate(text, value)
      if (at?.atWord || meant.includes(text)) starts.push({ text, from: at?.from ?? 0, to: at?.to ?? 0 })
      else if (at) inside.push({ text, from: at.from, to: at.to })
    })
    groups = [...split(starts), { label: starts.length ? `Conțin „${value.trim()}”` : undefined, hits: inside }]
  }
  groups = groups.filter((g) => g.hits.length)
  const shown = groups.flatMap((g) => g.hits.map((h) => h.text))

  const show = () => {
    if (open) return
    setTyping(false)
    setActive(-1)
    setOpen(true)
  }
  const hide = () => {
    setOpen(false)
    setTyping(false)
    setActive(-1)
  }
  const choose = (text: string) => {
    onChange(text)
    hide()
  }

  // A tap or click elsewhere closes the list; scrolling the page with a finger does not.
  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => {
      if ((e.type === 'pointerdown') === (e.pointerType === 'mouse') && !root.current?.contains(e.target as Node)) hide()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('pointerup', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('pointerup', outside)
    }
  }, [open])

  // Coming back to the browser window focuses the field again: that must not open the list.
  useEffect(() => {
    const left = () => { away.current = document.activeElement === input.current }
    window.addEventListener('blur', left)
    return () => window.removeEventListener('blur', left)
  }, [])

  // The list ends above the bottom of the screen or the phone's keyboard. With too little room the field moves up first.
  useLayoutEffect(() => {
    if (!open) return
    const view = window.visualViewport
    const room = () => (view ? view.offsetTop + view.height : window.innerHeight) - input.current!.getBoundingClientRect().bottom - 14
    const fit = () => list.current?.style.setProperty('max-height', `${Math.round(Math.max(136, Math.min(room(), 380)))}px`)
    const makeRoom = () => {
      if (room() < 230) root.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
      fit()
    }
    fit()
    const box = list.current
    const mark = box?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (box && mark) box.scrollTop = mark.offsetTop - box.clientHeight / 2
    const later = setTimeout(makeRoom, 200) // not between the press and the release of the mouse button
    view?.addEventListener('resize', makeRoom)
    return () => {
      clearTimeout(later)
      view?.removeEventListener('resize', makeRoom)
    }
  }, [open])

  useLayoutEffect(() => {
    if (typing && list.current) list.current.scrollTop = 0
  }, [typing, value])

  useLayoutEffect(() => {
    const box = list.current
    const row = active < 0 ? null : document.getElementById(`${id}-${active}`)
    if (!box || !row) return
    const heading = row.parentElement!.querySelector<HTMLElement>('.cb-heading')?.offsetHeight ?? 0
    if (active === 0) box.scrollTop = 0
    else if (row.offsetTop - heading < box.scrollTop) box.scrollTop = row.offsetTop - heading
    else if (row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = row.offsetTop + row.offsetHeight - box.clientHeight
  }, [active, id])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return
    const last = shown.length - 1
    const go = (n: number) => {
      e.preventDefault()
      setActive(n)
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const down = e.key === 'ArrowDown'
      if (e.altKey) {
        e.preventDefault()
        if (down) show()
        else hide()
      } else if (!open) {
        show()
        // The closed list has no rows yet: the full one starts with `first`.
        const full = split(all(options)).flatMap((g) => g.hits.map((h) => h.text))
        go(chosen ? full.indexOf(chosen) : down ? 0 : full.length - 1)
      } else if (active < 0) go(!typing && chosen ? shown.indexOf(chosen) : down ? Math.min(0, last) : last)
      else go(down ? (active === last ? 0 : active + 1) : active === 0 ? last : active - 1)
    } else if (!open) return
    else if ((e.key === 'Home' || e.key === 'End') && !e.shiftKey && shown.length && (active >= 0 || !typing)) go(e.key === 'Home' ? 0 : last)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') setActive(-1)
    else if (e.key === 'Enter') {
      if (active >= 0) {
        e.preventDefault()
        choose(shown[active]!)
      } else hide() // the form is sent with what was typed
    } else if (e.key === 'Tab') {
      if (active >= 0) choose(shown[active]!)
      else hide()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      if (typing) onChange(before.current)
      hide()
    }
  }

  let n = -1
  return (
    <div
      className="cb"
      ref={root}
      onBlur={(e) => {
        // Without a new focus the phone only closed its keyboard: the list stays, so that a tap on a row still counts.
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) hide()
      }}
    >
      <label htmlFor={`${id}-input`}><span>{label}</span></label>
      <div className="cb-field">
        <input
          ref={input}
          id={`${id}-input`}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && shown.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            if (!typing) before.current = !value.trim() || meant.length ? value : ''
            setTyping(true)
            setActive(-1)
            setOpen(true)
            onChange(e.target.value)
          }}
          onFocus={(e) => {
            if (away.current) {
              away.current = false
              return
            }
            e.target.select()
            show()
          }}
          onClick={show}
          onKeyDown={onKeyDown}
        />
        {value && (
          <button
            type="button"
            className="cb-clear"
            tabIndex={-1}
            aria-label={`Șterge: ${label}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onChange('')
              setTyping(false)
              setActive(-1)
              setOpen(true)
              input.current!.focus()
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        )}
        <button
          type="button"
          className="cb-arrow"
          tabIndex={-1}
          aria-label={`Lista de localități: ${label}`}
          aria-expanded={open}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (open) return hide()
            input.current!.focus()
            show()
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9.5l6 6 6-6" /></svg>
        </button>
        {open && (
          <div className="cb-list" ref={list} tabIndex={-1} onMouseDown={(e) => e.preventDefault()}>
            {shown.length === 0 && <p className="cb-none">{none}</p>}
            {shown.length > 0 && (
              <div role="listbox" id={`${id}-list`} aria-label={label}>
                {groups.map((g, i) => (
                  <div key={g.label ?? i} role={g.label ? 'group' : 'presentation'} aria-labelledby={g.label ? `${id}-g${i}` : undefined}>
                    {g.label && <div className="cb-heading" id={`${id}-g${i}`} role="presentation">{g.label}</div>}
                    {g.hits.map((h) => {
                      const at = ++n
                      return (
                        <div
                          key={h.text}
                          id={`${id}-${at}`}
                          role="option"
                          className="cb-row"
                          aria-selected={h.text === chosen}
                          data-active={at === active || undefined}
                          onClick={() => choose(h.text)}
                        >
                          <Name {...h} />
                          {h.text === chosen && (
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
