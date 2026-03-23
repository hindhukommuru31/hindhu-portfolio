# Hindhu Kommuru — Portfolio Website

A responsive React portfolio with Three.js 3D animations, glassmorphism PMP badge, and smooth scroll effects.

## Tech Stack
- React 19 + Vite 8 · Three.js · CSS Modules · GitHub Actions CI/CD

## Local Development
```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy to GitHub Pages — Step by Step

### 1. Create GitHub repo
Go to github.com/new → create public repo named `hindhu-portfolio`

### 2. Confirm vite.config.js base matches repo name
```js
base: '/hindhu-portfolio/',
```

### 3. Update homepage in package.json
```json
"homepage": "https://YOUR_USERNAME.github.io/hindhu-portfolio"
```

### 4. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/hindhu-portfolio.git
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages
- Repo Settings → Pages → Source: **GitHub Actions** → Save

### 6. Done!
GitHub Actions auto-deploys on every push to main.
Live URL: `https://YOUR_USERNAME.github.io/hindhu-portfolio/`

## Customize Content
Edit **`src/data/resume.js`** — all resume content lives here.
