# ⚡ Quick Start Guide

## 🎯 Get Started in 3 Steps

### Step 1: Setup
Download all project files and place `logo-tiktok.png` in the same folder.

### Step 2: Test Locally
Open `index.html` in your web browser (double-click it).

### Step 3: Deploy (Optional)
Choose your favorite hosting:
- **Vercel**: Run `vercel` in the project folder
- **Netlify**: Drag folder to https://app.netlify.com/drop
- **GitHub Pages**: Push to GitHub and enable Pages in Settings

## 🎨 What You'll See

- **Animated Logo**: Your TMZ logo with glow effects
- **Particle Effects**: Floating particles in green/blue
- **Social Links**: 4 beautifully styled platform buttons
- **Smooth Animations**: Everything fades in nicely

## 🎮 Try These Features

1. **Hover over links**: Watch the smooth hover effects
2. **Click the logo**: See explosion particles
3. **Use arrow keys**: Navigate between links
4. **Try Konami Code**: ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA for rainbow mode!
5. **Click logo 5 times fast**: Activate particle storm

## 📱 Mobile Friendly

The site automatically adapts to:
- 📱 Phones
- 📱 Tablets
- 💻 Desktops

## 🔧 Quick Customizations

### Change Link Colors
Edit `style.css` around line 350-400 (platform-specific colors)

### Add New Social Link
Copy a link block in `index.html` and modify:
```html
<a href="YOUR_URL" class="social-link PLATFORM">
    <i class="fab fa-ICON"></i>
    <span class="link-text">PLATFORM</span>
    <span class="link-subtitle">@username</span>
</a>
```

### Adjust Animation Speed
In `style.css`, find `animation:` properties and change duration values.

## 🆘 Common Issues

**Logo not showing?**
→ Make sure logo-tiktok.png is in the correct folder

**No animations?**
→ Check browser console (F12) for errors

**Mobile looks wrong?**
→ Clear cache and hard refresh (Ctrl+Shift+R)

## 📊 File Sizes

- HTML: ~5 KB
- CSS: ~11 KB
- JavaScript: ~15 KB (total)
- Total (without logo): ~31 KB
- Super fast loading! ⚡

## 🌐 Browser Support

✅ Chrome/Edge (recommended)
✅ Firefox
✅ Safari
✅ Mobile browsers

## 💡 Pro Tips

1. Test on mobile before deploying
2. Use Vercel for automatic HTTPS
3. Add Google Analytics in main.js
4. Compress your logo for faster loading
5. Share the link on your social profiles!

## 🎓 Learn More

- Full docs: See `README.md`
- Deploy guide: See `DEPLOYMENT.md`
- Code is commented for easy understanding

---

**Ready to launch? Just open index.html!** 🚀
