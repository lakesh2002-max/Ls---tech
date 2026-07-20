# LS Tech — Live Deployment Guide

This guide explains how to deploy your static LS Tech Website (Version 3.0) to free web hosting platforms in less than 5 minutes.

---

## 1. Vercel Deployment (Recommended)
Vercel is extremely fast and provides automated continuous deployments from GitHub.

### Method A: Drag & Drop (No Code/No Login required first)
1. Open the [Vercel drag-and-drop dashboard](https://vercel.com/new).
2. Compress your main project directory (`web site` folder) into a ZIP file, or drag the folder directly into the browser upload box.
3. Wait 10 seconds. Your live web link (e.g. `https://yourname.vercel.app`) is ready!

### Method B: Git Integration
1. Push your code repository to GitHub (see the GitHub section below).
2. Go to [Vercel](https://vercel.com/) and sign in with your GitHub account.
3. Click **Add New** → **Project**.
4. Import your `LS-Tech` repository.
5. Click **Deploy**. Vercel will automatically redeploy your site every time you run `git push`.

---

## 2. Netlify Deployment
Netlify is another excellent free platform with instant drag-and-drop support.

### Method A: Netlify Drop (Fastest)
1. Open your browser and navigate to [Netlify Drop](https://app.netlify.com/drop).
2. Drag your entire `web site` directory and drop it inside the dashed upload container.
3. Instantly, your site gets deployed under a random domain. You can configure a custom name under `Site Settings`.

### Method B: Netlify CLI
If you have node installed:
```bash
npm install netlify-cli -g
netlify deploy --dir=. --prod
```

---

## 3. GitHub Pages
GitHub Pages hosts directly out of your GitHub repository.

1. Go to [GitHub](https://github.com/new) and create a repository named `lstech`.
2. Push your project code to the repository:
   ```bash
   git init
   git add .
   git commit -m "feat: init v3.0 release"
   git remote add origin https://github.com/YOUR_USERNAME/lstech.git
   git branch -M main
   git push -u origin main
   ```
3. Inside your GitHub Repository, click on **Settings** (top tab bar).
4. Scroll down to the sidebar menu and select **Pages**.
5. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
6. Set the branch selection dropdown to `main` (and folder to `/ (root)`). Click **Save**.
7. In about 1-2 minutes, your website will be live at `https://YOUR_USERNAME.github.io/lstech/`.

---

## 4. Cloudflare Pages
Cloudflare Pages is highly reliable and integrates directly with your repository.

1. Sign up/log in at the [Cloudflare Dashboard](https://dash.cloudflare.com/sign-up/pages).
2. Select **Pages** → **Create a project** → **Connect to Git**.
3. Authorize GitHub, choose your repository, and select `Deploy`.
4. Your website is instantly accelerated by Cloudflare's CDN!
