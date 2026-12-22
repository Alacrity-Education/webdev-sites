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
- Add images with `node scripts/add-image.mjs <file> "<alt text>"`; it prints the reference to use.
- Only `"_status": "published"` documents are built.
- Rich text is Lexical JSON. Copy the shape from an existing page.

## Limits

- This repository is public, including every branch. No secrets, private data or unpublished personal details in code, content or commit messages.
- Never push to `main` from a site, and never touch another site's branch or folder.
- The live CMS (cms.alacrity.ro) is only read, for images the copied content uses. Never write to it.
- Forms are displayed but cannot be submitted: there is no server behind these sites.
- Remove Alacrity's own text, people and images from a site that is not about Alacrity. Do not invent testimonials, partners, statistics or people: leave a clearly marked placeholder and report it.
- `npx tsc --noEmit` reports 16 errors that come from the original code. Do not add new ones.
