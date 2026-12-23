import React from 'react'
import { A } from '@/components/Md'

type Props = { id: string; date: string; title: string; text: string[]; file: { href: string; label: string } }

/** An official notice about a funded project, word for word, with its logos. */
export const Release: React.FC<Props> = ({ id, date, title, text, file }) => (
  <section className="band" id={id}>
    <article className="wrap release">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="Uniunea Europeană, Guvernul României, Instrumente Structurale 2014-2020" height={178} src="/sigle-proiect-ue.webp" width={1100} />
      <p className="release-date">Comunicat de presă, {date}</p>
      <h2>{title}</h2>
      {text.map((p) => (
        <p className={p.startsWith('- ') ? 'release-item' : undefined} key={p}>
          {p}
        </p>
      ))}
      <p>
        <A className="more" href={file.href}>
          {file.label}
        </A>
      </p>
    </article>
  </section>
)
