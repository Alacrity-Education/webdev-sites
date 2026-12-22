import React from 'react'
import { MemberSearch } from '@/components/MemberSearch'
import { getCounties, getMembers } from '@/data/site'
import { Section } from './Section'

export async function Members() {
  const [members, counties] = await Promise.all([getMembers(), getCounties()])
  return (
    <Section id="lista">
      <MemberSearch counties={counties} members={members} />
    </Section>
  )
}
