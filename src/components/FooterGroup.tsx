'use client'
import { useState, type ReactNode } from 'react'

/** One group of the footer menu: a heading and its links. On phones the heading opens the list. */
export function FooterGroup({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className="footer-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
        <svg aria-hidden="true" viewBox="0 0 12 8" width="12" height="8"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      <span className="footer-title">{label}</span>
      <ul data-open={open || undefined}>{children}</ul>
    </>
  )
}
