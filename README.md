# NARUTOOOU.github.io

Personal cybersecurity portfolio for Mohamed Rabia, published with GitHub Pages at <https://narutoooou.github.io>.

## Stack

- Static HTML, CSS, and JavaScript
- No build step, backend, or package manager
- GitHub Pages deployment from the `main` branch root

## Structure

```text
.
├── index.html                 # Main portfolio page
├── styles.css                 # Design system and responsive layout
├── script.js                  # Navigation, reveal animations, active section state
├── 404.html                   # GitHub Pages not-found page
├── assets/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── graduation-topology.svg
│   └── mohamed-rabia-cv.pdf
├── robots.txt
└── sitemap.xml
```

## Local preview

Because there is no build step, any static server works:

```powershell
python -m http.server 8080
```

Then open <http://127.0.0.1:8080>.

## Adding a project

1. Add a new project card to the `#projects` section in `index.html`.
2. Put project images under `assets/`.
3. Link to the repository, architecture notes, or writeup.
4. Keep claims accurate: mark what is verified separately from what is documented but unconfirmed.

## Content policy

- No invented certifications, employers, statistics, or contact details.
- Tools are listed only when they appear in public work.
- The featured network project distinguishes GNS3-verified details from configuration claims that exist only in the original PPTX/DOCX.

## Deployment

GitHub Pages serves this repository as the user site for `NARUTOOOU.github.io`. Pushes to `main` publish automatically.
