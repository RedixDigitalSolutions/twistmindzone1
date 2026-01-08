# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   cd your-project-folder
   vercel
   ```

3. Follow the prompts - it will be live in seconds!

## Deploy to Netlify

1. **Drag & Drop Method**:
   - Go to https://app.netlify.com/drop
   - Drag your project folder
   - Done! Your site is live

2. **CLI Method**:
   ```bash
   npm install -g netlify-cli
   netlify deploy
   ```

## Deploy to GitHub Pages

1. **Create a repository** on GitHub

2. **Push your files**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to Settings > Pages
   - Source: Deploy from a branch
   - Branch: main / root
   - Save

4. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

## Deploy to Firebase

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and Initialize**:
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**:
   ```bash
   firebase deploy
   ```

## Local Testing

Before deploying, test locally:

### Using Python:
```bash
python -m http.server 8000
```
Visit: http://localhost:8000

### Using Node.js:
```bash
npx http-server
```

### Using VS Code:
- Install "Live Server" extension
- Right-click index.html
- Select "Open with Live Server"

## Custom Domain Setup

### For Vercel:
1. Go to your project dashboard
2. Settings > Domains
3. Add your custom domain
4. Update your domain's DNS records

### For Netlify:
1. Site Settings > Domain Management
2. Add custom domain
3. Follow DNS instructions

## Performance Optimization Tips

1. **Optimize Images**:
   - Use WebP format for better compression
   - Resize logo to appropriate dimensions

2. **Enable CDN**:
   - Most hosting platforms provide automatic CDN

3. **Add Caching**:
   Create a `vercel.json`:
   ```json
   {
     "headers": [
       {
         "source": "/(.*)",
         "headers": [
           {
             "key": "Cache-Control",
             "value": "public, max-age=31536000, immutable"
           }
         ]
       }
     ]
   }
   ```

## SSL Certificate

All modern hosting platforms provide free SSL automatically:
- ✅ Vercel
- ✅ Netlify
- ✅ GitHub Pages
- ✅ Firebase

## Environment Setup

No environment variables needed! This is a static site that works out of the box.

## Troubleshooting

### Logo not showing?
- Make sure `logo-tiktok.png` is in the same folder as `index.html`
- Check file name matches exactly (case-sensitive)

### Animations not working?
- Check browser console for JavaScript errors
- Ensure all JS files are loaded
- Try hard refresh (Ctrl + Shift + R)

### Mobile display issues?
- Clear cache
- Test in multiple browsers
- Check viewport meta tag is present

## Monitoring

Add these services for monitoring:

- **Google Analytics**: Track visitors
- **Hotjar**: See user behavior
- **Vercel Analytics**: Built-in performance monitoring

## Updates

To update your deployed site:

**Vercel**:
```bash
vercel --prod
```

**Netlify**:
```bash
netlify deploy --prod
```

**GitHub Pages**:
```bash
git add .
git commit -m "Update"
git push
```

---

Need help? Check the main README.md or reach out via social media!
