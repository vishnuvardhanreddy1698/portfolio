# Vishnuvardhan Reddy — Portfolio

A single-page personal portfolio built with plain HTML, CSS and JavaScript.

## Structure

```
index.html            all page content
assets/styles.css     design system, layout, responsive rules
assets/script.js      theme toggle, nav, scroll reveals, contact form
assets/favicon.svg    site icon
resume.pdf            <- add your resume PDF here
```

## Editing

- **Name, role, email:** search for `Vishnuvardhan Reddy` and `vardhanvishnu046046@gmail.com` in `index.html`.
- **Skills:** the chip lists inside `#skills`.
- **Projects:** the three `<article class="project">` blocks inside `#work`.
- **Education / experience:** the `<li>` items inside `.timeline`.
- **Rotating hero words:** the `roles` array in `assets/script.js`.

## Resume

Drop your `resume.pdf` in the project root and commit it. The Resume buttons
detect the file automatically; until it exists they stay disabled with a note.

## Deploy

This repository is served by GitHub Pages. Every push to `main` publishes to
https://<your-username>.github.io/<repo>/
