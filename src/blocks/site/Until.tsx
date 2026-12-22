'use client'
import React from 'react'

import { useNow } from '@/site/useNow'

/** Shows the details through the end of `day` in Romania, then the `ended` text. */
export const Until: React.FC<{ day: string; ended: React.ReactNode; children: React.ReactNode }> = ({
  day,
  ended,
  children,
}) => {
  const now = useNow()
  return now && now.ymd > day ? ended : children
}
