# Quick Setup Guide

## Step 1: Install Dependencies
Open terminal in the project folder and run:
```bash
npm install
```

## Step 2: Start Development Server
```bash
npm run dev
```

## Step 3: Open in Browser
Visit: http://localhost:5173

## Step 4: Build for Production
```bash
npm run build
```

## Step 5: Deploy to Vercel

### Option A: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: Vercel Dashboard (Easier)
1. Create GitHub repository
2. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. Go to https://vercel.com
4. Click "New Project"
5. Import your GitHub repository
6. Click "Deploy"

Done! Your portfolio is live! 🎉

## Customization Tips

1. **Update your info**: Edit component files in `src/components/`
2. **Change colors**: Modify `tailwind.config.js`
3. **Add your photo**: Place in `public/` folder and update Hero.jsx
4. **Update links**: Add your GitHub, LinkedIn, email in Hero.jsx and Projects.jsx
5. **Add resume**: Place PDF in `public/` and link in Hero.jsx

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Build errors?**
```bash
rm -rf node_modules
npm install
npm run build
```

**Need help?**
Check the full README.md for detailed documentation.
