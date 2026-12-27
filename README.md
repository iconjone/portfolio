# jonathansamuel.dev

Personal portfolio website for **Jonathan Samuel** — Principal Software Engineer, Applied AI at Dell Technologies.

## Features

- Dark architectural design system built with semantic HTML, Vanilla CSS, and Vanilla JavaScript (zero build-step dependencies).
- Interactive **Silicon-to-Service** architecture explorer.
- Filterable **Selected Work** showcase with bespoke inline SVG technical schematics and full case-study modals.
- **Experience Timeline**, **Patents & Recognition** (3 granted + 20+ pending), **Engineering Notes** reader modal, **Interactive Print-Ready Resume**, and Contact section.

## Local Preview

```bash
python3 -m http.server 8000
```

## Deployment (GitHub Pages + Porkbun Custom Domain)

This repository is configured with a `CNAME` file pointing to `jonathansamuel.dev`.

### Required DNS Records on Porkbun (`jonathansamuel.dev`)

| Type  | Host  | Answer              |
|-------|-------|---------------------|
| A     | `@`   | `185.199.108.153`   |
| A     | `@`   | `185.199.109.153`   |
| A     | `@`   | `185.199.110.153`   |
| A     | `@`   | `185.199.111.153`   |
| CNAME | `www` | `iconjone.github.io`|
