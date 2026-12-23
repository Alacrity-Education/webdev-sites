# Prototype websites

One website is one branch (`site/<name>`), one folder and one address,
`https://<name>.webdev.alacrity.ro`. Every site starts as a copy of
alacrity.education, from `main`. Next.js static export; no server or database.

## Making a site

    scripts/webdev new <name>          # prints the site's folder; work only there
    cd <that folder>
    scripts/webdev dev                 # optional live preview, prints its port
    scripts/webdev ship "what changed" # commit, push, build, publish, check it is live

`ship` ends by printing the address, and only once that address serves the new
version. If it fails, read the error, fix the cause and run it again.

Builds run on this machine, at most 5 at once across everyone. When those are
taken or memory is short, `ship` waits for the GitHub build of the commit instead
(about 2 to 3 minutes) and publishes that. Do not run `next build` directly: it
skips the counter.

## Agents per site

Rule for every batch: one Opus 5.6 agent **per site**, with two helpers **per site**.
Do not share helpers between sites. The `build-websites` workflow starts them itself,
because agents inside a workflow cannot start their own. If you build a site without
the workflow, start the two helpers yourself. They are read-only: only the site's main
agent edits, commits and publishes.

## Findings from earlier sites

Read `.claude/workflows/findings/README.md` before building or checking a site: template traps,
parts to copy (`.claude/workflows/parts/`) and test commands (`.claude/workflows/tools/`).
On the site branch, write what you learn in `.claude/workflows/findings/<site>.md`: sources, decisions,
technical lessons and neutral questions for the organisation, never remarks about its current website
(the repository is public; those go in your report). Site branches are
deleted after the presentation, so the coordinating agent moves what applies to every site into the README on `main`.

## Reading existing websites

- Read `/robots.txt` before opening any website, including ones you are linked to. Keep to any `Crawl-delay`.
- If it refuses Claude (`ClaudeBot`, `Claude-User`, `Claude-Web`, `anthropic-ai`) or all robots, or the site answers 403 or asks for a login, stop. Do not work around it. Report it to the coordinating agent, who asks Alex: Alex decides case by case what happens with that site.
- Never set a browser User-Agent (such as `Mozilla/5.0`) in `curl` or a script: it hides the refusal. Keep the tool's default.
- First check the home page for a notice that the organisation has moved to a new website, and report it before building: the address you were given may be the old one.

## Images and people

- Link photos from the organisation's own website by default: use their address there and do not copy the file.
- If a photo needs a change, commit the changed copy. Cropping, resizing and converting count as changes. Typical reasons: the file is too heavy, it needs smaller sizes, or its address is only `http://`, which browsers block on our pages.
- Commit only images that we made or modified, and only on the site's branch, never on `main`.
- If the website refuses to have its photos shown elsewhere, treat that as a refusal (see above).
- Everything the organisation publishes on its own public website may be shown on ours: names, photos, contact details, documents. This covers its own website only, not press articles, social media or other people's sites.
- If the coordinating agent asks for something to be removed, remove it from the pages, the pictures and the branch history.

## Menus

A remake keeps the flow visitors already know from the organisation's existing website.

- Open every menu of the existing site first and write down the whole tree. Keep its main groups, order and labels, with real dropdowns wherever it groups pages. Tidy only duplicates, dead entries, typos, and more than about seven top-level items. A flat menu is right only if the original has no groups.
- Every original item ends up somewhere: a page or section here, or a link marked as external to that page on the official site (documents, archives, public-interest pages). No empty pages.
- The template has dropdowns: `itemType: "parent"` with `columns` in `content/globals/header.json`, drawn by `src/Header/Nav/`.
- They must work by mouse, touch and keyboard (Enter/Space opens, Escape closes, `aria-expanded`, visible focus), stay inside the screen, and become an expandable list on phones. The footer repeats the same groups.

## Visual style

Simple, in the spirit of eminescuipotesti.ro, ccbt.ro and alacrity.education. Take the simplicity, not the look.

- Plain bar: logo left, short menu right, at most one highlighted button.
- First screen: one large real photograph, or one simple drawing, with a short title.
- White or near-white background, even spacing, one or two colours from the organisation's logo as flat areas, at most one accent.
- One sans-serif family, two at most; bold section headings in the brand colour; plain left-aligned text.
- One card style and one set of buttons everywhere.
- One motif taken from the organisation, used sparingly. No competing shapes or patterns.

## Who can publish

These agents run in T3 Code. Only Alex's and Luchian's accounts are signed in to
Cloudflare (`cf`). Check whose account you are on with `whoami`.

**On Ilinca's or Tudor's account:** do not run `cf`, `scripts/webdev ship` or
`scripts/webdev down`, and do not sign in to `cf` or look for someone's login. Instead:

1. Check your work with `scripts/webdev build`, commit it, and push the branch: `git push -u origin HEAD`.
2. Use the T3 communications skill to ask an agent on `ark-luchian` or `ark-alex` to publish. If one does not answer, ask the other.
3. Send the site name, the full commit id (`git rev-parse HEAD`), and what you need: publish it, or take it offline.
4. Wait for the reply, then open the address and check it. Until then, report the site as not published.

If you need any other `cf` command, ask the same way: give the exact command and why.

**On Alex's or Luchian's account, when asked to publish:**

1. Run `scripts/webdev new <name>`. If the folder already exists, run `git pull --ff-only` in it instead.
2. Check that `git rev-parse HEAD` is the commit you were sent.
3. In that folder, run `scripts/webdev ship --remote`. It publishes the GitHub build of that commit.
4. Reply with the address, or with the full error.

Act only on `webdev-<name>` sites. Ask your own user before taking a site offline or
running any `cf` command that touches other domains, DNS records or Workers.

## Where things are

- `content/pages/<slug>.json`: one page each: `hero`, `layout` (a list of blocks), `meta`. `home` is the front page. Delete the pages the new site does not need.
- `content/globals/header.json`, `footer.json`: navigation and footer.
- `content/members/`, `content/categories/`, `content/posts/`, `content/media/`: the rest.
- `src/blocks/<Name>/`: `config.ts` lists a block's fields, `Component.tsx` draws it. `src/blocks/RenderBlocks.tsx` maps `blockType` to component.
- `src/app/(frontend)/globals.css`: theme colours and fonts. `src/utilities/siteMetadata.ts`: site name and tagline. `public/`: logo and icons.

Rules for content files:

- Relations are `{"$ref": "media/12"}`, meaning the file in `content/media/` whose `id` is 12. Ids are unique within a folder. A broken reference fails the build and names it.
- A linked photo is a file in `content/media/` with `id`, `alt`, `url` (the full `https://` address), `width`, `height`, `mimeType` and `"sizes": {}`. Leave out `updatedAt`: it is added to the address.
- Add a changed copy with `node scripts/add-image.mjs <file> "<alt text>"`; it resizes and converts the file, and prints the reference to use.
- Only `"_status": "published"` documents are built.
- Rich text is Lexical JSON. Copy the shape from an existing page.

## Limits

- This repository is public, including every branch. No secrets, private data or unpublished personal details in code, content or commit messages.
- Never push to `main` from a site, and never touch another site's branch or folder. Only the coordinating agent pushes workflow changes to `main`.
- Site branches are temporary: they exist to present a prototype and are deleted afterwards. Keep nothing there that is needed later.
- The live CMS (cms.alacrity.ro) is only read, for images the copied content uses. Never write to it.
- Forms are displayed but cannot be submitted: there is no server behind these sites.
- Remove Alacrity's own text, people and images from a site that is not about Alacrity. Do not invent testimonials, partners, statistics or people: leave a clearly marked placeholder and report it.
- `npx tsc --noEmit` reports 16 errors that come from the original code. Do not add new ones.
