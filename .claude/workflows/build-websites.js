export const meta = {
  name: 'build-websites',
  description: 'Build and publish one website per brief, each on its own branch, at <name>.webdev.alacrity.ro',
  whenToUse: 'The user wants one or more new prototype websites. args: {sites: [{name, brief}]}',
  phases: [
    { title: 'Build', detail: 'one agent per website: branch, edit, publish' },
    { title: 'Check', detail: 'a fresh agent reviews each published site and fixes problems' },
  ],
}

const input = typeof args === 'string' ? JSON.parse(args) : args
const sites = Array.isArray(input) ? input : input && input.sites
if (!Array.isArray(sites) || !sites.length) throw new Error('args must be {sites: [{name, brief}]}')
const seen = new Set()
for (const s of sites) {
  if (!/^[a-z0-9]([a-z0-9-]{0,38}[a-z0-9])?$/.test(s.name || '')) throw new Error(`bad site name: ${s.name}`)
  if (!s.brief) throw new Error(`${s.name}: missing brief`)
  if (seen.has(s.name)) throw new Error(`${s.name} is listed twice`)
  seen.add(s.name)
}

const RESULT = {
  type: 'object',
  required: ['published', 'folder', 'url', 'summary', 'placeholders', 'problems'],
  properties: {
    published: { type: 'boolean', description: 'true only if the last publish was confirmed with the live address' },
    folder: { type: 'string' },
    url: { type: 'string' },
    summary: { type: 'string', description: 'what the site contains or what was fixed, in two or three sentences' },
    placeholders: { type: 'array', items: { type: 'string' }, description: 'facts, text or images the owner still has to supply' },
    problems: { type: 'array', items: { type: 'string' }, description: 'anything unfinished or broken' },
  },
}

const results = await pipeline(
  sites,
  (s) =>
    agent(
      `Create and publish the website "${s.name}".

Brief from the user:
${s.brief}

Read AGENTS.md in the repository root first and follow it. Run \`scripts/webdev new ${s.name}\` from the repository root; if it says the folder already exists, continue in that folder. Then work only in that folder.
Plan the pages, then change the content, navigation, footer, site name, colours, logo and components to fit the brief. It should read as its own website, not as Alacrity's with new text. Publish with \`scripts/webdev ship\` early, then improve and publish again until the brief is met. If AGENTS.md says your account cannot publish, ask for each publish the way it describes.`,
      { label: `build:${s.name}`, phase: 'Build', schema: RESULT },
    ),
  (built, s) => {
    if (!built || !built.published) return { name: s.name, checked: false, ...(built || { published: false, problems: ['the build agent stopped early'] }) }
    return agent(
      `Another agent built the website "${s.name}". It is at ${built.url}, its source is in ${built.folder}, and the rules are in that folder's AGENTS.md. Work only in that folder.

The brief was:
${s.brief}

Check the published site, not the source alone: fetch every page, follow every internal link and image, and view the pages at phone and desktop width if you have a browser available. Look for parts of the brief that are missing, leftover Alacrity content, invented facts, broken links or images, placeholder text that looks real, and layout or contrast problems. Fix what you find and publish with \`scripts/webdev ship\`, or by asking as AGENTS.md describes if your account cannot publish. Report what you fixed and what remains; carry over these open placeholders if they still apply: ${JSON.stringify(built.placeholders)}`,
      { label: `check:${s.name}`, phase: 'Check', schema: RESULT },
    ).then((r) => (r ? { name: s.name, checked: true, ...r } : { name: s.name, checked: false, ...built }))
  },
)

const done = results.map((r, i) => r || { name: sites[i].name, published: false, checked: false, problems: ['failed'] })
log(`${done.filter((r) => r.published).length} of ${sites.length} websites published`)
return done
