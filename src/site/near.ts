import type { Show } from './content'

/** Four other shows for about the same age, spread so that pages do not all name the same ones. */
export const near = (show: Show, shows: Show[]) =>
  shows
    .filter((s) => s.slug !== show.slug)
    .sort(
      (a, b) =>
        Math.abs(a.min - show.min) - Math.abs(b.min - show.min) ||
        ((a.id * 7 + show.id) % 11) - ((b.id * 7 + show.id) % 11),
    )
    .slice(0, 4)
