# BeamVault

A modern, blue-themed free BeamNG.drive mods website.

Inspired by the clean layout of BeamFree, rebuilt with a cooler dark + electric blue aesthetic, glass cards, and smooth hover effects.

## Live Preview

Open `index.html` in any browser, or deploy to GitHub Pages (see below).

## Features

- Dark navy / black background with blue neon accents
- Glassmorphism cards
- Responsive layout (mobile → desktop)
- Hero with stats
- Recently updated, Mod of the day, Trending sections
- Upload CTA
- Clean footer

## Deploy to GitHub Pages (step-by-step)

### 1. Create a new repository on GitHub

1. Go to [https://github.com/new](https://github.com/new)
2. Repository name: `beamvault` (or any name you like)
3. Make it **Public**
4. Do **not** add a README, .gitignore or license (we already have the files)
5. Click **Create repository**

### 2. Push this folder to the repo

Open a terminal in the `beamvault` folder and run:

```bash
git init
git add .
git commit -m "Initial BeamVault site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/beamvault.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Branch: `main` / folder: `/ (root)`
5. Click **Save**

After 1–2 minutes your site will be live at:

```
https://YOUR_USERNAME.github.io/beamvault/
```

## Local development

Just open `index.html` in your browser.  
No build step required (Tailwind is loaded via CDN).

## Customization

- Colors are defined in the Tailwind config inside `index.html` under the `beam` palette
- Change the site name by searching for `BeamVault`
- Add real mod images by replacing the gradient placeholders with `<img>` tags

## License

Feel free to use and modify this template for your own projects.
