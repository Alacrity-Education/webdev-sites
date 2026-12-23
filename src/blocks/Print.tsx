import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

const Plate: React.FC<{ files: string[]; label: string; board?: boolean }> = ({ files, label, board }) => (
  <figure className={board ? 'plate plate-board' : 'plate'}>
    <div>
      {files.map((f) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" height={212} key={f} src={f} width={500} />
      ))}
    </div>
    <figcaption>{label}</figcaption>
  </figure>
)

/** Two-colour print, shown with the two colours of the firm's own logo. */
export const Print: React.FC<{ title: string; id?: string; text: string[] }> = ({ title, id, text }) => (
  <section className="band tone-pale" id={id}>
    <div className="wrap stack">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div className="plates">
        <Plate files={['/tipar-rosu.svg']} label="Prima culoare" />
        <span aria-hidden="true">+</span>
        <Plate files={['/tipar-albastru.svg']} label="A doua culoare" />
        <span aria-hidden="true">=</span>
        <Plate board files={['/tipar-rosu.svg', '/tipar-albastru.svg']} label="Pe cutie" />
      </div>
    </div>
  </section>
)
