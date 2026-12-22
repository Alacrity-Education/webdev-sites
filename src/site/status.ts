export const CHECKED_YMD = '2026-12-22'
export const statusOf = (start: string | undefined, end: string | undefined, today: string) =>
  !start || !end ? null : today > end ? ('off' as const) : ('on' as const)
