'use client'
import React from 'react'
import { isHoliday } from './dates'
import { useNow } from './useNow'

/** Shown only on legal holidays, for which the centre publishes no hours. */
export const HolidayNote: React.FC = () => {
  const now = useNow()
  return now && isHoliday(now.ymd) ? <strong className="line holiday">Azi este sărbătoare legală: programul poate fi altul.</strong> : null
}
