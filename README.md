# Tanishq Sahu — Portfolio

Personal portfolio site built with React + Vite. Deployed at [tanishqsahu.github.io](https://tanishqsahu.github.io)

## 🚀 Deploy to GitHub Pages (Step-by-Step)

### 1. Create the GitHub repo

Go to [github.com/new](https://github.com/new) and create a repo named **exactly**:
```
tanishqsahu.github.io
```
(replace `tanishqsahu` with your actual GitHub username)

### 2. Push this project

```bash
cd portfolio
git init
git add .
git commit -m "initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. The workflow in `.github/workflows/deploy.yml` will auto-run on every push

### 4. Your site goes live at:
```
https://YOUR_USERNAME.github.io
```

---

## ✏️ Customizing Content

All content lives in **one file**: `src/data.js`

Update these fields before deploying:
- `github` — your GitHub profile URL
- `linkedin` — your LinkedIn URL
- Project `github` links — links to your actual repos

---

## 🛠 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Build

```bash
npm run build
```

Output goes to `/dist` — this is what GitHub Pages serves.
