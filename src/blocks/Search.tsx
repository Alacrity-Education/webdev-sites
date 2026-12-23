import React, { Suspense } from 'react'
import { Finder } from '@/components/Finder'
import type { Family, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

/** Search in the product list, in all of it or in one family. */
export const Search: React.FC<SectionProps & { family?: Family; examples: string[] }> = ({ family, examples, ...section }) => (
  <Section {...section}>
    <Suspense>
      <Finder examples={examples} family={family} lang={section.lang as Lang} />
    </Suspense>
  </Section>
)
