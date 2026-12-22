# webdev-sites

Prototype websites built by agents, one branch each, published at
`https://<name>.webdev.alacrity.ro`. The starting point is the code and published
content of alacrity.education.

## By hand

    scripts/webdev new bakery
    cd ../webdev-sites-worktrees/bakery
    # edit content/ and src/
    scripts/webdev ship "First version"

`scripts/webdev` alone lists every command. It needs `gh` and `cf` (package
`cloudflare-cf`), both signed in, and Node 22 or newer.
Only Alex and Luchian are signed in to `cf`; agents on other accounts ask theirs to
publish, as described in AGENTS.md.

## With agents

In Claude Code, in this folder:

> Run the build-websites workflow for: "bakery", a bakery in Botoșani with a menu
> and opening hours; "robotics-club", a high school robotics club looking for sponsors.

Every site gets one Opus 5.6 agent and two helpers of its own (Sonnet 5.6, read-only).
The helpers work in parallel first: one researches the subject and its current website,
the other maps the code. The Opus agent then builds the site in its own branch and
folder, and a fresh Opus 5.6 agent checks the published site and fixes what it finds.

## How publishing works

Every push to a `site/` branch is built by GitHub Actions, which has no secrets and
publishes nothing. `scripts/webdev ship` takes the files from a local build when one
of the 5 local slots is free and from GitHub otherwise, then uploads them with
`cf deploy` as a Cloudflare Worker named `webdev-<name>`. Cloudflare creates the
DNS record and certificate on the first publish. Sites are public but marked
`noindex`.

`scripts/webdev down <name>` takes a site offline.

## Updating the starting point

`main` started from commit f2281e9 of Alacrity-Education/new.alacrity.education. It
has its own history, so changes are carried over as a patch, not a merge.
To bring in newer code, on `main`:

    git fetch template
    git diff f2281e9 template/main -- src public | git apply -3

then update the commit above. `template` is that repository, fetch only. `npm run snapshot` refreshes the content. Existing sites do not change.
