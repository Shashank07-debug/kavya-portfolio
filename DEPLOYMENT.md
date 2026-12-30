# GitHub Pages Deployment Guide — Kavya S. Architecture Portfolio

This repository is configured for automatic deployment to **GitHub Pages** using **GitHub Actions**.

Expected live URL (replace `YOUR-GITHUB-USERNAME` with your real GitHub username):

```text
https://YOUR-GITHUB-USERNAME.github.io/kavya-architecture-portfolio/
```

---

## 1. Prerequisites

- A GitHub account.
- **Git** installed locally (`git --version`).
- Repository name set to **`kavya-architecture-portfolio`** (Public).
  > If you choose a different repository name, update `base` in `vite.config.ts` to match `'/<your-repo-name>/'` before pushing.
- **Node.js 22** (used inside GitHub Actions automatically; optional locally if you want to test builds).

---

## 2. Create the GitHub Repository

1. Sign in to GitHub and click **New repository**.
2. Set **Repository name** to: `kavya-architecture-portfolio`.
3. Set **Visibility** to **Public**.
4. Leave **Initialize with README**, **.gitignore**, and **license** **unchecked** (this project already has its own files and `.gitignore`).
5. Click **Create repository**.

---

## 3. Initialize Git and Commit Locally

Open a terminal inside the project root (`E:\kavya portfolio`):

```bash
git init
git branch -M main
git add .
git commit -m "Initial portfolio commit ready for GitHub Pages"
```

> Note: `.gitignore` excludes `node_modules/`, `dist/`, `.env*`, IDE files, and build caches. All source files (`src/`), extracted web assets (`public/assets/`), `package.json`, `package-lock.json`, `vite.config.ts`, `.github/workflows/deploy.yml`, and the original studio PDFs remain included unless you choose to remove PDFs later.

---

## 4. Connect the Remote and Push to `main`

Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/kavya-architecture-portfolio.git
git push -u origin main
```

---

## 5. Enable GitHub Pages (One-Time Setup)

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions** (do **not** choose "Deploy from a branch").
4. Save if prompted.

---

## 6. Run / Watch the GitHub Actions Deployment

- Every push to `main` automatically triggers **`.github/workflows/deploy.yml`**.
- You can also trigger it manually anytime from the **Actions** tab → **Deploy Architecture Portfolio to GitHub Pages** → **Run workflow**.
- The workflow performs:
  1. Checkout repository (`actions/checkout@v4`)
  2. Set up Node.js 22 (`actions/setup-node@v4`)
  3. Install locked dependencies (`npm ci`)
  4. TypeScript validation (`npx tsc --noEmit`)
  5. Production build (`npm run build`)
  6. SPA fallback creation (`cp dist/index.html dist/404.html`)
  7. Upload artifact & deploy to GitHub Pages (`actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`)

---

## 7. Verify the Deployment

Once the **build** and **deploy** jobs turn green in the **Actions** tab:

1. Open `https://YOUR-GITHUB-USERNAME.github.io/kavya-architecture-portfolio/`.
2. Confirm the preloader, hero renders, all 8 project chapters, and Kavya's portrait load properly.
3. Open a deep project page (for example, `.../works/masterplan-site`) and press **Refresh** (`F5`) — `dist/404.html` loads the SPA and React Router renders the exact project page cleanly.
   > Note: GitHub Pages serves `404.html` with an HTTP `404` status code on direct deep-link refresh even though the page renders normally in the browser.
4. Test the `mailto:` and `tel:` links and copy buttons in the Contact section.

---

## 8. Publishing Future Updates

After editing any file in the project:

```bash
git add .
git commit -m "Describe your update"
git push
```

GitHub Actions automatically rebuilds and republishes the site to GitHub Pages.

---

## 9. Troubleshooting Failed Deployments

- **404 on images or blank white page**: Check that the repository name matches `base: '/kavya-architecture-portfolio/'` in `vite.config.ts` exactly (case-sensitive).
- **Workflow fails on `npm ci`**: Make sure `package-lock.json` is committed and in sync with `package.json`.
- **Workflow fails on `npx tsc --noEmit`**: Run `npx tsc --noEmit` locally to see the exact TypeScript error before pushing.
- **Pages deployment permission error**: Confirm **Settings → Pages → Source** is set to **GitHub Actions** and the repository allows Actions (`Settings → Actions → General`).
- **Missing PDF/image assets**: Verify `public/assets/` was not ignored and was committed (`git ls-files public/assets`).
