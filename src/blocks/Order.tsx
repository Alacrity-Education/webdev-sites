import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import type { Doc } from '@/types'
import { Section, type SectionProps } from './Section'

const Downloads: React.FC<{ files: Doc[]; note: string }> = ({ files, note }) => (
  <ul className="files">
    {files.map((f) => (
      <li key={f.href}>
        <a className="file" href={f.href}>
          <svg aria-hidden="true" height="26" viewBox="0 0 24 24" width="26">
            <path d="M12 3v12m-5-5 5 5 5-5M4 20h16" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span>
            <strong>{f.label}</strong>
            <span className="file-detail">{f.detail}</span>
            <span className="sr"> ({note})</span>
          </span>
        </a>
      </li>
    ))}
  </ul>
)

type Step = { title: string; text: string; files?: Doc[] }

/** The order by form, step by step. */
export const Steps: React.FC<SectionProps & { items: Step[]; after?: string }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.title}>
          <span aria-hidden="true" className="ring">
            {i + 1}
          </span>
          <div>
            <h3>{s.title}</h3>
            <p>
              <Md>{s.text}</Md>
            </p>
            {s.files && <Downloads files={s.files} note="fișier PDF pe ortodac.ro" />}
          </div>
        </li>
      ))}
    </ol>
    {after && (
      <p className="after">
        <Md>{after}</Md>
      </p>
    )}
  </Section>
)

/** The drawing on the company's measuring sheet, beside what the sheet asks for. */
export const Measure: React.FC<SectionProps & { paragraphs?: string[]; items?: string[]; link?: { label: string; href: string } }> = ({
  title,
  paragraphs,
  items,
  link,
  ...section
}) => (
  <Section {...section}>
    <div className="split">
      <figure className="drawing">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Piciorul stâng, văzut din lateral și de jos, cu locurile de măsurat numerotate de la 1 la 6: patru benzi de măsurare pe picior, înălțimea până la gleznă și linia de sub talpă"
          height={1192}
          loading="lazy"
          src="/images/masuratori.svg"
          width={1728}
        />
        <figcaption>Desenul pentru piciorul stâng din fișa de măsurători Ortodac</figcaption>
      </figure>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={paragraphs} />
        {items && (
          <ul className="ticks">
            {items.map((i, n) => (
              <li key={n}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        )}
        {link && (
          <p>
            <A className="more" href={link.href}>
              {link.label}
            </A>
          </p>
        )}
      </div>
    </div>
  </Section>
)

/** The company's German order text and form. */
export const German: React.FC<{ text: string; file: Doc; tone?: 'plain' | 'pale' }> = ({ text, file, tone }) => (
  <Section id="bestellformular" lang="de" tone={tone}>
    <div className="german">
      <div>
        <h2>Bestellformular</h2>
        <p>
          <Md>{text}</Md>
        </p>
      </div>
      <Downloads files={[file]} note="PDF auf ortodac.ro" />
    </div>
  </Section>
)
