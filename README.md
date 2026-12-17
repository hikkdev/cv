# Kaushal Kishore – portfolio

React + Vite + TypeScript. No UI framework; all styles are in `src/index.css`.

## Edit content

Everything on the page (intro, work, experience, skills, contact, hobbies) lives in `src/data.ts`.
Replace `public/Kaushal-Kishore-CV.pdf` when your CV changes, and `public/kaushal.png` for the photo.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # serves dist/
```

## Deploy to GitHub Pages (repo: hikkdev/cv)

1. Copy this project's files into the repo root, replacing the old `index.html`, `contact.html` and `hobbies.html`.
   Keep `CNAME` if you use a custom domain. The old `images/` folder can go (the photo is now in `public/`).
2. Commit and push to `main`.
3. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

`vite.config.ts` uses a relative base, so the site works at `hikkdev.github.io/cv/` and on a custom domain.
`public/contact.html` and `public/hobbies.html` redirect old links to the new contact section.
