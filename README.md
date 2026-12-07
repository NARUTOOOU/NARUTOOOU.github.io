# NARUTOOOU.github.io

Personal cybersecurity portfolio for Mohamed Rabia, published with GitHub Pages at <https://narutooou.github.io>.

## Stack

- Static HTML, CSS, and JavaScript
- No build step, backend, or package manager
- GitHub Pages deployment from the `main` branch root

## Structure

```text
.
├── index.html                       # Editorial portfolio home
├── styles.css                       # Design system and responsive layout
├── script.js                        # Navigation, reveal, terminal story, expertise tabs
├── 404.html                         # GitHub Pages not-found page
├── projects/
│   └── graduation-project.html      # Case File 001
├── research/
│   └── index.html                   # Research log and empty state
├── assets/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── graduation-topology.svg
│   └── mohamed-rabia-cv.pdf
├── robots.txt
└── sitemap.xml
```

## Content model

- **Public evidence** is linked to a case file or repository.
- **Focus areas** are labeled as current direction, not completed work.
- **Unverified claims** are explicitly separated from GNS3-verified facts.

The interactive terminal on the homepage is a guided narrative. It does not execute commands or simulate security scans.

## Local preview

```powershell
python -m http.server 8080
```

Then open <http://127.0.0.1:8080>.

## Adding a project case file

1. Copy `projects/graduation-project.html` to a new descriptive filename.
2. Update the title, metadata, brief, evidence, and links.
3. Add a card and index entry in the `#case-files` section of `index.html`.
4. Keep verified, documented-only, and unverified claims clearly separated.
5. Do not include credentials, personal data, or third-party target details.

## Adding a research entry

Use the entry template in `research/index.html`. Each entry should include area, status, summary, environment, evidence, limitations, and disclosure state.

## Deployment

GitHub Pages serves this repository as the user site for `NARUTOOOU.github.io`. Pushes to `main` publish automatically.
