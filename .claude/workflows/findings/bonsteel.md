# bonsteel (Bon Steel, structural engineering design, Timișoara)

Source: https://bonsteel.ro/ (five pages, Romanian and English).
Photos: 34 drawings and 4 logos linked from there. Changed copies in git: the logo, redrawn as SVG from
the firm's PNG, and the share picture.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| Acasa / Home | `/`, `/en` |
| Despre noi / About us | `/despre-noi`, `/en/about-us` |
| Servicii / Services | `/servicii`, `/en/services` |
| Portofoliu / Portfolio | `/portofoliu`, `/en/portfolio`: the same 17 projects in the same order, on one page |
| Colaboratori / Collaborators | no separate page; see the questions |
| Contact | `/contact`, `/en/contact`; the message form is linked on the official site |
| Anunț de presă (PDF, every page) | `/anunt-de-presa`, word for word with the four logos, linked from the home page and the footer |

The menu is flat, as in the original. RO and EN lead to the same page in the other language.

## Placeholders

- Working hours (contact page, both languages).
- Tax number and trade register number (contact page, both languages).

## Questions for the owner

- Which address should visitors use? Shown now: the one from the contact page.
- Which collaborators should be listed?
- Are there photographs of finished structures, and years for the projects?
- What are the working hours?

## Technical notes

- First screen: a section from the portfolio over the whole width, standing on a burgundy band with the title. The home page starts with the projects.
- `content/works/`: one file per project, with both languages, the 3D model and the section. Home, inner page headers and the portfolio all read from it.
- `src/blocks/Gallery.tsx`: cards that open a `<dialog>` with both drawings, previous and next, arrow keys, Escape. Can be reused for other portfolios.
- Line drawings on near-white paper: `filter: brightness(1.03)` and `mix-blend-mode: multiply` hide the edge of the picture on any light background. Linking the original looked better than tracing it with `potrace`.
- Two root layouts, `(ro)` and `(en)`, and `global-not-found.tsx` for the 404 page.
- Menu breakpoint: 1024 px, for five short items, the language switch and the phone button.
- The official site keeps the language in the address: link its form with `?lang=ro` or `?lang=en`.
- Alt texts of shared logos need a version per language (`altEn` in `content/media/`).
