# 🎯 Twist Mind Zone - Social Links Hub

A fully animated, modern, and mobile-responsive social media links page featuring dynamic particle effects, interactive animations, and a stunning visual experience.

## ✨ Features

- **Fully Animated Interface**: Smooth entrance animations, particle systems, and interactive hover effects
- **Mobile Responsive**: Optimized for all screen sizes (desktop, tablet, mobile)
- **Particle System**: Dynamic floating particles with customizable colors
- **Interactive Logo**: 3D tilt effects, click explosions, and animated responses
- **Platform-Specific Styling**: Each social link has unique hover effects and brand colors
- **Keyboard Navigation**: Navigate links using arrow keys and Enter
- **Easter Eggs**: Hidden features including Konami Code and secret modes
- **Performance Optimized**: Debounced/throttled events for smooth performance
- **Accessibility**: Reduced motion support for users with motion sensitivity

## 🎨 Design

The design is based on the TMZ logo colors:
- Primary Green: `#00ff00`
- Primary Blue: `#0066ff`
- Light Green: `#7fff00`
- Accent Colors: Cyan, white

## 📱 Supported Platforms

- TikTok (@twistmindzone)
- YouTube (@twistmindzone)
- Snapchat (@sayy_more)
- Facebook

## 🚀 Quick Start

### Option 1: Open Locally
1. Download all files to a folder
2. Make sure `logo-tiktok.png` is in the same folder
3. Open `index.html` in your web browser

### Option 2: Deploy to Web
Upload all files to your web hosting service:
- index.html
- style.css
- particles.js
- animations.js
- main.js
- logo-tiktok.png

### Recommended Hosting Options:
- **Vercel**: Free, instant deployment
- **Netlify**: Free tier with custom domain
- **GitHub Pages**: Free hosting for static sites
- **Firebase Hosting**: Google's free hosting solution

## 📂 File Structure

```
project/
│
├── index.html          # Main HTML structure
├── style.css           # All styles and animations
├── particles.js        # Particle system controller
├── animations.js       # Advanced animation effects
├── main.js            # Main app controller & utilities
├── logo-tiktok.png    # Your TMZ logo
└── README.md          # This file
```

## 🎮 Easter Eggs

Try these hidden features:

1. **Konami Code**: Press ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A for rainbow mode
2. **Logo Secret**: Click the logo 5 times quickly for a particle storm
3. **Click Anywhere**: Click on the background for ripple effects
4. **Logo Interaction**: Click the logo for an explosion effect

## 🛠️ Customization

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-green: #00ff00;
    --primary-blue: #0066ff;
    --light-green: #7fff00;
}
```

### Add More Links
Add new links in `index.html`:
```html
<a href="YOUR_URL" target="_blank" class="social-link PLATFORM" data-platform="PLATFORM">
    <div class="link-bg"></div>
    <i class="fab fa-ICON"></i>
    <span class="link-text">PLATFORM NAME</span>
    <span class="link-subtitle">@username</span>
    <div class="link-icon-arrow">
        <i class="fas fa-arrow-right"></i>
    </div>
</a>
```

### Adjust Particle Count
Modify in `particles.js`:
```javascript
this.maxParticles = window.innerWidth < 768 ? 30 : 50; // Change these numbers
```

## 📊 Analytics Integration

To track link clicks, integrate Google Analytics in `main.js`:

```javascript
trackEvent(eventName, data) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, data);
    }
}
```

## 🌐 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Optimized particle system with automatic cleanup
- Debounced scroll and resize events
- Hardware-accelerated CSS animations
- Minimal DOM manipulation
- Responsive image loading

## 🎯 SEO Optimization

Add these meta tags to `index.html` for better SEO:

```html
<meta name="description" content="Connect with Twist Mind Zone on all social platforms">
<meta property="og:title" content="Twist Mind Zone - Social Links">
<meta property="og:image" content="logo-tiktok.png">
<meta name="twitter:card" content="summary_large_image">
```

## 📝 License

This project is created for Twist Mind Zone. Feel free to modify and use for your purposes.

## 🤝 Credits

- Design & Development: Custom built
- Icons: Font Awesome 6.5.1
- Fonts: Google Fonts (Poppins)

## 📧 Support

For questions or issues, reach out through any of the social platforms linked on the page.

---

**Built with ❤️ by Redix Digital Solutions**

*Version 1.0 - January 2026*
