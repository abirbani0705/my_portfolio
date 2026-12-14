# Abir Bani – Portfolio (React + Vite)

## Run it locally (VS Code)
1. Install Node.js 18+ from https://nodejs.org
2. Open this folder in VS Code, then open the terminal (Ctrl+`).
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the address shown (usually http://localhost:5173).

## Edit your content
All text lives in `src/data.js` (profile, skills, projects, experience, education, community).
Colors and fonts are the variables at the top of `src/styles.css`.
To add a "Download CV" button, put your PDF in `public/` and set `cvUrl: "/YourCV.pdf"` in `src/data.js`.

## Deploy on Vercel
**Option A – with GitHub (recommended)**
1. Create a GitHub repository and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, import the repo.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.
Every `git push` redeploys the site.

**Option B – Vercel CLI**
```bash
npm i -g vercel
vercel          # first deploy (preview)
vercel --prod   # production
```
