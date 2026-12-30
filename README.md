# Palanivel Palanisamy — Portfolio

Personal portfolio built with React 19 + Vite. No UI libraries: plain CSS with
theme tokens, inline SVG icons, and Google Fonts (Geist, Geist Mono, Instrument Serif).

## Run it

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Edit content

All text lives in [`src/data.js`](src/data.js): profile links, stats, projects,
experience, skills, education. Change it there, not in the components.

- **CV button**: `PROFILE.resume` points to `public/Palanivel-Palanisamy-Resume.pdf`
  (set it to `""` to hide the buttons). Its Word source is `resume/Palanivel-Palanisamy-Resume.docx`,
  which the site does not serve: edit that, export it as PDF (Word or WPS: **Save as / Export > PDF**)
  over the file in `public/` with the same name, and push.
- **"Open to opportunities" badge**: set `PROFILE.openToWork` to `true`.
- **"Current role" badge and the "Currently" tile in About**: set `current: true` on that job in
  `EXPERIENCE` (it is `false`, so neither shows; the dates still say "Present").
- **Project diagrams**: each project's `flow` is a list of columns of node labels;
  `core` is the column that gets highlighted. Keep labels to ~13 characters.
- **Project links**: an optional `links` list on a project (`{ label, href }`) adds buttons under its card,
  such as a live demo and the source code; the first one is the main button.

## Colours

| Role | Colour | Used for |
| --- | --- | --- |
| Primary | Purple `#8a3ffc` | Buttons, highlighted words, glows, active states, the ticker band |
| Secondary | Black `#09080c` | Page and cards; the terminal and contact card stay black in light mode too |
| Third | Light lime `#d4f56a` or light gold `#f2cf7a` | Small accents: live dots, success states, diagram data dots, stars |

- **Switch the third colour**: in `index.html`, change `data-accent="lime"` to `data-accent="gold"`.
- **Change a colour**: edit `--purple`, `--tertiary` (and `--tertiary-deep`, its darker
  version for text in light mode) at the top of `src/index.css`.
- Dark is the default theme; visitors can switch to light with the sun/moon button.

## Files

| File | What it does |
| --- | --- |
| `src/data.js` | All site content |
| `src/App.jsx` | Page sections and small hooks (theme, clock, scroll reveal) |
| `src/Flow.jsx` | Animated architecture diagrams on project cards |
| `src/icons.jsx` | Inline SVG icons |
| `src/index.css` | Design tokens (dark + light), layout, animations |

## Deploy

Hosted on **Vercel**, connected to this GitHub repo: every push to `main` deploys
the live site, and every other branch or pull request gets its own preview address.

First-time setup (once): sign in at [vercel.com](https://vercel.com) with GitHub, choose
**Add New… > Project**, import `palanivel-portfolio`, keep the detected settings
(Framework **Vite**, build `npm run build`, output `dist`) and press **Deploy**.

Before pushing, check the build locally: `npm run build && npm run preview`.
