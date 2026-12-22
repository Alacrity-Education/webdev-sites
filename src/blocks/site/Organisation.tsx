import React from 'react'

import { getMembers } from '@/components/site/content'
import { MemberSearch } from '@/components/site/MemberSearch'
import { nb, Rich, Section, type Common } from '@/components/site/ui'

export const Members: React.FC<Common & { source: string }> = async ({ source, ...rest }) => (
  <Section {...rest}>
    <MemberSearch members={await getMembers()} />
    <p className="small source">
      <Rich text={source} />
    </p>
  </Section>
)

/** Names grouped by county or region. */
export const Council: React.FC<
  Common & { groups: { title: string; people: { name: string; role: string }[] }[] }
> = ({ groups, ...rest }) => (
  <Section {...rest}>
    <div className="council">
      {groups.map((g) => (
        <div key={g.title + g.people[0]!.name}>
          <h3>{nb(g.title)}</h3>
          <ul>
            {g.people.map((p) => (
              <li key={p.name}>
                <strong>{nb(p.name)}</strong>
                <span className="small">{nb(p.role)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Each number sits in the ring of the emblem. */
export const Principles: React.FC<Common & { items: { title: string; body: string[] }[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ol className="principles">
      {items.map((p, i) => (
        <li key={p.title}>
          <span className="ring" aria-hidden="true">
            {i + 1}
          </span>
          <div className="prose">
            <h3>{nb(p.title)}</h3>
            {p.body.map((t) => (
              <p key={t}>{nb(t)}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

type Node = { n: string; label: string }
const Box: React.FC<Node> = ({ n, label }) => (
  <div className="tree__box">
    <strong>{n}</strong> {nb(label)}
  </div>
)
export const Tree: React.FC<Common & { top: Node; items: (Node & { sub?: Node })[]; note: string }> = ({
  top,
  items,
  note,
  ...rest
}) => (
  <Section {...rest}>
    <div className="tree">
      <Box {...top} />
      <ul>
        {items.map(({ sub, ...n }) => (
          <li key={n.label}>
            <Box {...n} />
            {sub && (
              <ul>
                <li>
                  <Box {...sub} />
                </li>
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
    <p className="small source">
      <Rich text={note} />
    </p>
  </Section>
)
