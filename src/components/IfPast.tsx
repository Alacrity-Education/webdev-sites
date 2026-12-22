'use client'
import type { ReactNode } from 'react'

import { isPast } from '@/site/time'

import { useNow } from './useNow'

/** Shows one thing before a concert and another after it. */
export function IfPast({ iso, builtAt, past, ahead }: { iso: string; builtAt: number; past: ReactNode; ahead: ReactNode }) {
  return isPast(iso, useNow(builtAt)) ? past : ahead
}
