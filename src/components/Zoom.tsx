'use client'
import React, { useRef } from 'react'

/** Opens the product picture at its full size, as a click does in the company's own catalogue. */
export const Zoom: React.FC<{ alt: string; src: string; size: number; children: React.ReactNode }> = ({ alt, src, size, children }) => {
  const box = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <button
        className="zoom"
        onClick={() => {
          setOpen(true)
          box.current?.showModal()
        }}
        type="button"
      >
        {children}
        <span className="sr">Măriți poza</span>
      </button>
      <dialog aria-label={alt} className="zoom-box" onClick={() => box.current?.close()} onClose={() => setOpen(false)} ref={box}>
        {open && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={alt} height={size} src={src} width={size} />
        )}
        <button className="btn" type="button">
          Închide
        </button>
      </dialog>
    </>
  )
}
