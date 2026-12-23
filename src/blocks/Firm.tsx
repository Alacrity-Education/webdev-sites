import React from 'react'
import { Address, Phones } from '@/components/Facts'
import { A } from '@/components/Md'
import { getFirm } from '@/data/site'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Row: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => (
  <div>
    <dt>{name}</dt>
    <dd>{children}</dd>
  </div>
)

/** `full` adds the registration numbers. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { t } = section
  const { street, town, email, legal, register, taxId } = await getFirm()
  const place = `${street}, ${town}, Bihor`
  return (
    <Section {...section}>
      <dl className="facts">
        <Row name={t.phone}>
          <Phones t={t} />
        </Row>
        <Row name={t.email}>
          <a href={`mailto:${email}`}>{email}</a>
        </Row>
        <Row name={t.address}>
          <Address t={t} />
          <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`} t={t}>
            {t.map}
          </A>
        </Row>
        {full && (
          <>
            <Row name={t.company}>{legal}</Row>
            <Row name={t.register}>{register}</Row>
            <Row name={t.taxId}>{taxId}</Row>
          </>
        )}
      </dl>
    </Section>
  )
}

/** The scan, small, next to what it says. */
export const Permit: React.FC<SectionProps & { image: Media; open: string; facts: { name: string; value: string }[] }> = ({
  image,
  open,
  facts,
  ...section
}) => (
  <Section {...section}>
    <div className="permit">
      <a href={image.url}>
        <img alt={image.alt} height={image.height} loading="lazy" src={image.url} width={image.width} />
      </a>
      <div className="stack">
        <dl className="facts">
          {facts.map((f) => (
            <Row key={f.name} name={f.name}>
              {f.value}
            </Row>
          ))}
        </dl>
        <p>
          <A href={image.url} t={section.t}>
            {open}
          </A>
        </p>
      </div>
    </div>
  </Section>
)
