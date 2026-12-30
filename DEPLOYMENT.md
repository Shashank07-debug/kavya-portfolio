# GitHub Pages Deployment Guide — Kavya S. Architecture Portfolio

This repository is configured for automatic deployment to **GitHub Pages** using **GitHub Actions**.

- **GitHub Repository:** https://github.com/Shashank07-debug/kavya-portfolio
- **Owner:** `Shashank07-debug`
- **Repository name:** `kavya-portfolio`
- **Expected live URL:** https://Shashank07-debug.github.io/kavya-portfolio/

---

## 1. Prerequisites

- Git installed locally (`git --version`).
- Repository remote set to `https://github.com/Shashank07-debug/kavya-portfolio.git` (already configured as `origin`).
- `base: '/kavya-portfolio/'` in `vite.config.ts` (already configured).
- **Node.js 22** runs automatically inside GitHub Actions.

---

## 2. Enable GitHub Pages (Required One-Time Manual Setup)

If you previously saw this error in GitHub Actions:

> `Get Pages site failed. Please verify that the repository has Pages enabled and configured to build using GitHub Actions.`

It means GitHub Pages has not been turned on with the **GitHub Actions** source in the repository settings yet.

1. Open https://github.com/Shashank07-debug/kavya-portfolio/settings/pages
2. Under **Build and deployment** → **Source**, select **GitHub Actions** (do **not** select "Deploy from a branch").
3. Save if prompted.

> This is a GitHub repository setting that must be enabled once by the repository owner. After it is enabled, re-run the workflow or push to `main`.

---

## 3. Commit and Push Deployment Fixes

```bash
git status
git add vite.config.ts DEPLOYMENT.md
git commit -m "Configure GitHub Pages base path for kavya-portfolio"
git push origin main
```

---

## 4. How Automatic Deployment Works

- Every push to the `main` branch automatically runs `.github/workflows/deploy.yml`.
- You can also trigger it manually from **Actions** → **Deploy Architecture Portfolio to GitHub Pages** → **Run workflow**.
- Workflow steps:
  1. Checkout repository (`actions/checkout@v4`)
  2. Setup Node.js 22 with npm cache (`actions/setup-node@v4`)
  3. Install dependencies (`npm ci`)
  4. TypeScript validation (`npx tsc --noEmit`)
  5. Production build (`npm run build`)
  6. Generate SPA fallback (`cp dist/index.html dist/404.html`)
  7. Configure GitHub Pages (`actions/configure-pages@v5`)
  8. Upload `dist` artifact (`actions/upload-pages-artifact@v3`)
  9. Deploy to GitHub Pages (`actions/deploy-pages@v4`)

---

## 5. Verify Deployment

Once both the **build** and **deploy** jobs pass in the **Actions** tab:

1. Open https://Shashank07-debug.github.io/kavya-portfolio/
2. Verify the hero renders, all 8 project chapters, and Kavya's portrait load properly.
3. Open a nested route directly (e.g. `https://Shashank07-debug.github.io/kavya-portfolio/works/masterplan-site`) and press **Refresh** (`F5`) — `dist/404.html` loads the SPA and React Router renders the exact page.
4. Test the `mailto:` and `tel:` links and copy buttons in the Contact section.

---

## 6. Future Updates

```bash
git add .
git commit -m "Describe your update"
git push origin main
```

GitHub Actions automatically rebuilds and republishes the latest site.

---

## 7. Troubleshooting

- **`Get Pages site failed`**: Enable **Settings → Pages → Build and deployment → Source → GitHub Actions**.
- **Assets 404 or blank page**: Confirm `vite.config.ts` uses `base: '/kavya-portfolio/'` matching the exact repo name `kavya-portfolio`.
- **`npm ci` fails**: Ensure `package-lock.json` is committed and matches `package.json`.
- **Actions permission error**: Check **Settings → Actions → General** allows workflows to run.
