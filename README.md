# Aniket Chakradeo — Simple Portfolio

A lightweight rewrite of my portfolio designed to be easy to maintain and deploy.

## Why this version?

The old portfolio was built from a large React template with many dependencies, generated GitHub data, components, charts, and build tooling. This version intentionally has **no framework and no npm dependencies**.

### Files

```text
.
├── index.html      # Page structure + text
├── styles.css      # All styling
├── script.js       # Portfolio content + tiny interactions
├── assets/         # Images
└── README.md
```

## Editing the site

Most updates only require editing `script.js`.

- Add/edit skills in `const skills`
- Add/edit experience in `const experience`
- Add/edit projects in `const projects`
- Change links, name, bio, and navigation in `index.html`
- Change colors/layout in `styles.css`

## Run locally

Because this is a static site, you can simply open `index.html`.

For a local development server, use any static server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Vercel

### Option 1 — GitHub + Vercel

1. Create a new GitHub repository.
2. Upload the contents of this folder.
3. Import the repository into Vercel.
4. Framework Preset: **Other**
5. Build Command: leave blank.
6. Output Directory: leave blank / `.`
7. Deploy.

Every push to GitHub will then trigger a new deployment.

### Option 2 — Vercel CLI

Install the Vercel CLI and run:

```bash
vercel
```

No build command is required.

## Custom domain

If you want `aniket...` or another custom domain later, add it from the Vercel project settings.

## Notes

This site does not call the GitHub GraphQL API and does not require API tokens, environment variables, React, npm, or GitHub Actions.
