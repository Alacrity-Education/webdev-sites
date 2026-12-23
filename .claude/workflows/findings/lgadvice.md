# lgadvice

L&G Advice Serv SRL, IPC training and standards for electronics manufacturers, București. Official site: https://lg-advice.ro/, read on 23 December 2026.
Sixteen pages in Romanian, plain CSS and typed JSON. The code base comes from `site/docontab`; blocks, drawing and style are new.

## Original menu and where each item went

The original is one list of 13 entries. The two groups of courses are the ones its page "Programe de Instruiri" uses.

| Original | Here |
| --- | --- |
| Pagina de Start | Acasă `/` |
| Despre noi | `/despre-noi` |
| Programe de Instruiri | group "Programe de instruiri", first entry `/programe-de-instruiri` |
| IPC-A-610 Certification | same group, `/ipc-a-610` |
| IPC-A-600 Certification | same group, `/ipc-a-600` |
| IPC J-STD-001 Certification | same group, `/ipc-j-std-001` |
| IPC-7711/7721 Certification | same group, `/ipc-7711-7721` |
| IPC/WHMA-A-620 Certification | same group, `/ipc-whma-a-620` |
| Certified Interconnect Designer | same group, `/certified-interconnect-designer` |
| Certified Standard Expert - CSE (PDF) | same group, `/certified-standard-expert`, with a link to the PDF |
| Externalizarea Instruirilor | same group, `/externalizarea-instruirilor` |
| Legaturi Importante | group "Legături importante", first entry `/legaturi-importante` |
| Its pages Asamblarea in electronica, Circuite Imprimate, Design PCB | same group, one page each |
| Filme și fișiere Gerber (an entry without a page on Legături Importante) | short section on `/legaturi-importante` |
| Contact | header button `/contact` |
| Politica Cookies (footer) | external link in the footer |

## Choices

- First screen: our own drawing. The frame of the logo is opened up: the foot of the "L" is the circuit board, with one soldered lead on it. Labels are larger on phones.
- The home page starts from what a team does and leads to the matching programme.
- Four still pictures are taken from the firm's animated microscope pictures (`images/Solder joints 1, 3, 5.gif`), converted to WebP, about 20 KB each.
- The logo is redrawn as shapes, with the name as text.
- Course schedules and contents of standards are linked as PDF, with their year or revision beside the link.
- The lists of standards say in the heading that they are from 2013 or hold older revisions, and ask visitors to check the revision in force. The course pages ask visitors to confirm the revision when they enrol.
- Titles of standards are in English, marked `lang="en"`. Two titles (IPC-2223A, IPC-7525B) follow the cover of the document.
- No instructor is named. Only the general phone number and e-mail are shown.
- "Cereți o ofertă" opens an e-mail with the fields to fill in. There is no form.
- The address opens a map search, not a confirmed point.
- The link to the IPC certification portal (my.ipcedge.org) was not requested, because that host does not admit robots.

## Questions for the firm

- Opening hours?
- Dates of the next sessions, and prices?
- Current length of the J-STD-001, IPC-7711/7721 and IPC/WHMA-A-620 courses?
- Which revisions of the standards are taught and sold now?
- Current IPC membership and instructor certificates?
- Which privacy text should the site carry?
- Photographs of courses, the workshop or the team?

## For the next site

- Codes such as `IPC/WHMA-A-620` break at every hyphen. `T` in `src/components/Md.tsx` wraps them in `white-space: nowrap`, so copying and searching still work, unlike with word joiners.
- Many ports are taken while sites are built together. Ask the system for a free one and check the page title before looking at a screenshot.
