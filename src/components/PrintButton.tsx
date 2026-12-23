'use client'

export function PrintButton({ label }: { label: string }) {
  return (
    <button className="btn btn-line print-button" onClick={() => window.print()} type="button">
      {label}
    </button>
  )
}
