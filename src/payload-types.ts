/** Only what src/data/index.ts needs. The content shapes are in src/lib/content.ts. */
type Doc = { id: number | string } & Record<string, unknown>

export interface Config {
  auth: Record<string, unknown>
  blocks: Record<string, never>
  collections: Record<string, Doc>
  collectionsJoins: Record<string, never>
  collectionsSelect: Record<string, unknown>
  db: { defaultIDType: number }
  fallbackLocale: null
  globals: Record<string, Doc>
  globalsSelect: Record<string, unknown>
  locale: null
  user: unknown
  jobs: { tasks: unknown; workflows: unknown }
}
