export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Page = { id: number; slug: string; title: string; lead: string; meta: { title?: string; description: string } }
/** An item is shown under its section's title; `prefix` completes its name where it stands alone. */
export type Section = { title: string; prefix?: string; photo?: Media; items: (string | { name: string })[] }
export type Category = { id: number; slug: string; title: string; lead: string; photo?: Media; sections: Section[]; placeholder?: string }
export type Contact = {
  units: { id: string; title: string; name: string; placeholder?: string }[]
  address: string[]
  phones: Action[]
  emails: string[]
  map: string
  hours: string
}
/** A product as the pick lists use it: `name` on the page, `ask` in the request. */
export type Item = { name: string; ask: string }
