import React from 'react'
import { getGlobal } from '@/data/site'
import type { Portfolio } from '@/types'
import { PortfolioList } from './PortfolioList'

export async function PortfolioBlock() {
  const { kinds, clients } = await getGlobal<Portfolio>('portfolio')
  return <PortfolioList clients={clients} kinds={kinds} />
}
