# Deploy this portfolio to your own GitHub account

You need: a GitHub account, and this folder on your computer.

## Option A — upload in the browser (no commands)

1. On GitHub, click **New repository**.
2. Repository name: `portfolio` (or `vishnuvardhanreddy1698.github.io` for a root-level URL).
3. Set it to **Public**. Do **not** add a README, .gitignore or licence.
4. Click **Create repository**.
5. On the empty repo page click **uploading an existing file**.
6. Drag in `index.html`, `README.md`, and the whole `assets` folder. Commit.
   (You can also drag in your `resume.pdf` at this point.)
7. Go to **Settings → Pages**. Under *Build and deployment* set
   **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**. Save.
8. Wait 1–2 minutes. Your site is live at
   `https://vishnuvardhanreddy1698.github.io/portfolio/`

## Option B — with git

```bash
git init -b main
git add .
git commit -m "Portfolio site"
git remote add origin https://github.com/vishnuvardhanreddy1698/portfolio.git
git push -u origin main
```

Then Settings → Pages → Source: Deploy from a branch → main → / (root).

## After deploying

- Add `resume.pdf` to the repository root. The Resume buttons switch on by themselves.
- Replace the placeholder project cards and the timeline entries in `index.html`.
