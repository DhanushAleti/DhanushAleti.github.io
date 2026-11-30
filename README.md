# dhanushaleti.github.io

Personal site of **Dhanush Aleti**: chemical engineering at IIT Madras, founder of [Raha](https://raha.software).

Live at **https://dhanushaleti.github.io**

## Design

A lab-notebook page: one reading column, a margin column for notes (dates, roles, links), and
measured results set in monospace like a table of figures. Warm paper and warm black, one
vermilion accent, light and dark themes.

- Type: [Newsreader](https://fonts.google.com/specimen/Newsreader) (variable, optical sizes) and
  [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), loaded without blocking render.
- Accessibility: WCAG 2.2 AA. Text contrast is 5:1 or better in both themes, every control
  works from the keyboard with a visible focus ring, and motion is off under
  `prefers-reduced-motion`.
- The page works without JavaScript; `main.js` only wires up the theme toggle.

## Files

```
index.html        content and meta tags
styles.css        tokens (light/dark), layout, type, motion
main.js           theme toggle (the saved theme is applied inline in <head>)
404.html          not-found page
assets/           portrait (JPEG + WebP), favicon, touch icon, social card (og.png)
robots.txt, sitemap.xml
```

## Run locally

No build step.

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Editing

- Copy and links: `index.html`. Each project is an `<article class="project">` with a
  `.project-meta` margin note and a `.results` list of measured figures.
- Colours: the token blocks at the top of `styles.css` (light first, then dark).
- Update the "Now" date and `sitemap.xml` `lastmod` when the content changes.
