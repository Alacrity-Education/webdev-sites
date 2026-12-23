import Link from 'next/link'
import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { rows: { title: string; href?: string; text: string }[]; after?: string[] }

/** What can be ordered: the name on the left, what it covers on the right. With `href` the name leads to its page. */
export const Rows: React.FC<Props> = ({ rows, after, ...section }) => (
  <Section {...section}>
    <dl className="rows">
      {rows.map((r) => (
        <div key={r.title}>
          <dt>{r.href ? <Link href={r.href}>{joined(r.title)}</Link> : joined(r.title)}</dt>
          <dd>
            <Md lang={section.lang}>{r.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {after && (
      <div className="prose after">
        <Paragraphs lang={section.lang} text={after} />
      </div>
    )}
  </Section>
)
