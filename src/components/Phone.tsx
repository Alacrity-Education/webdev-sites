import React from 'react'
import type { Company } from '@/types'

export const Phone: React.FC<{ company: Company }> = ({ company }) => (
  <a className="nowrap" href={`tel:${company.phoneHref}`}>
    {company.phone}
  </a>
)
