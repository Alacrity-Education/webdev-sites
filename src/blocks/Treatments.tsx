import React from 'react'
import { Coat } from '@/components/Coat'
import { A, Md } from '@/components/Md'
import { getTreatments } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The treatments of content/globals/<lang>/treatments.json: in full on their own page,
 *  or as a short list whose names lead there (`page`: that page's address). */
export const Treatments = async ({ page, ...section }: SectionProps & { page?: string }) => {
  const { items, useLabel } = await getTreatments(section.lang)
  return (
    <Section {...section}>
      {page ? (
        <ul className="index">
          {items.map((t) => (
            <li key={t.id}>
              <Coat coat={t.coat} />
              <div>
                <h3>
                  <A href={`${page}#${t.id}`}>{t.name}</A>
                </h3>
                <p>{t.short}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="treatments">
          {items.map((t) => (
            <li id={t.id} key={t.id}>
              <Coat coat={t.coat} />
              <div>
                <h3>{t.name}</h3>
                <p>
                  <Md>{t.text}</Md>
                </p>
                {t.use && (
                  <p className="use">
                    <strong>{useLabel}:</strong> {t.use}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
