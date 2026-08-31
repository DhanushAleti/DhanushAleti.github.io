# dhanushaleti.github.io

Personal site for **Dhanush Aleti** — founder and AI orchestrator, building [Raha](https://raha-iota.vercel.app).

Live at **https://dhanushaleti.github.io**

## What this is

A single-page editorial site: fixed sidebar for identity and navigation, a scrolling
main column of sections (About, Raha, Selected Work, In Progress, Stack, Contact).
Dark-first with a light/dark toggle, built plain — no framework, no build step.

Design references the two-column editorial layout of [helloishan.com](https://helloishan.com),
rebuilt in a violet → cyan brand.

## Stack

- Static **HTML / CSS / JS** — zero dependencies, zero build.
- Fonts: Playfair Display + Inter (Google Fonts).
- Hosting: GitHub Pages.

## Structure

```
index.html      markup + content
styles.css      design system (theme tokens, layout, responsive)
main.js         theme toggle, mobile drawer, scroll reveal, active-nav
assets/         avatar + favicon
```

## Local preview

No build needed — open `index.html`, or serve the folder:

```bash
python3 -m http.server 5173
```

Then visit http://localhost:5173.

## Editing

- **Copy / links:** edit `index.html`.
- **Colours / spacing / type:** the `:root` (dark) and `:root[data-theme="light"]`
  token blocks at the top of `styles.css`.
- **Projects:** duplicate a `.work-card` block in the Selected Work section.

---

<sub>Building in public from Hyderabad, India.</sub>
