/** A concert counts as upcoming until two hours after it starts. */
export const isPast = (iso: string, now: number) => Date.parse(iso) + 2 * 3600_000 < now
