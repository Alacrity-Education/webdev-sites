# smartintegration

Consultancy company in Bucharest: technical assistance, consultancy and project management for public institutions and companies.
Official site: https://smartintegration.ro/, read on 23 December 2026. Romanian at `/`, English at `/en`, eight pages each.
Plain CSS and typed JSON; the two-language structure comes from `site/interaudit`.

## Original menu and where each item went

| Original | Romanian | English |
| --- | --- | --- |
| Cine suntem / About | `/cine-suntem` | `/en/about` |
| Expertiza / Expertise | `/expertiza` | `/en/expertise` |
| Portofoliu / Portfolio (dropdown) | dropdown, `/portofoliu` | dropdown, `/en/portfolio` |
| - Proiecte în derulare | `/portofoliu#in-derulare` | `/en/portfolio#ongoing` |
| - Proiecte finalizate | `/portofoliu#finalizate` | `/en/portfolio#finalised` |
| Cariere / Careers | `/cariere` | `/en/careers` |
| Parteneri / Partners | `/parteneri` | `/en/partners` |
| Contact | `/contact` | `/en/contact` |
| Noutăți and Articole (home page) | `/noutati`, in the menu | `/en/news` |
| Certificări | `/cine-suntem#certificari` | `/en/about#certifications` |
| Contact form | e-mail with prepared fields; the form is linked from the Romanian page | e-mail |
| Facebook, LinkedIn, Twitter | contact page | contact page |

Not taken over: funding news and guides from 2014-2021, lists of authorities, the site of the finished PRO Vest project
(the project itself is in the portfolio), the cookie page (this site sets no cookies).

## Sources and choices

- Projects: one entry for each project, in `content/globals/projects.json`, with a link to its official page. A project
  published on several pages has one entry. The year is the one in which the project ended; projects published only with a
  duration are under "Alte proiecte". The types used by the filter are ours.
- Amounts keep the label of the project page. Those that cover a whole investment and not the contract are left out.
- English pages link to the English page of a project or article where one exists with the same data (`pathEn`); the others are marked "in Romanian".
- Every published project period has ended, so all are listed as finalised.
- Company data: contact page and the 2025 procurement notices. English address: the one of the Romanian contact page.
- "Over 300 senior experts" counts those who joined the team in all projects so far.
- Certificates: standard, issue and end dates from the published certificates, in one sentence, with a request to ask for the current ones.
- Expert profiles: the English careers page; the Romanian text is a translation.
- The press release about the PNRR project is linked, not summarised.
- Photos are linked from project pages; captions name only the event given there. The logo is redrawn from the published one.

## Questions for the firm

- Which projects are ongoing now, and which positions are open?
- What are the office hours?
- Which certificates are valid today?
- Is there a team page or photographs of the office to show?

## For the next site

- The sitemap lists the pages of the second language: link to those, not only to the first language.
- A logo with one stroke width is quicker drawn as SVG strokes over the enlarged original than traced. A white stroke under the front loop makes the gap.
- A list of `<details>` with a filter: open the entry named in the address (`#id`) in the browser, because `:target` does not open it.
- A caption over the first photo met the text panel between 992 and 1200 px. The panel now starts at 1200 px.
- Partner sites that did not answer or no longer exist are named without a link.
- Not opened: facebook.com, linkedin.com, twitter.com, google.com/maps.
