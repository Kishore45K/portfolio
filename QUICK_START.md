# Quick Start Guide ⚡

Get your portfolio up and running in minutes!

## 5-Minute Setup

### 1. Start the Development Server
```bash
cd d:\kishore\Portfolio
npm run dev
```
✅ Your portfolio opens at `http://localhost:3000`

### 2. Basic Customization (5 minutes)

Edit `src/utils/constants.js`:

```javascript
// Change your professions (line 42)
export const typingText = [
  'Your Title 1',
  'Your Title 2',
  'Your Title 3',
]

// Update your projects (line 48)
export const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Description here',
    technologies: ['React', 'Node.js'],
    category: 'MERN',
    image: 'https://your-image.jpg',
    github: 'https://github.com/yourprofile/project',
    live: 'https://your-live-site.com',
  },
]

// Update social links (line 120)
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/yourprofile' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
]
```

### 3. Update Contact Info

In the same `constants.js` file, search for "contact" and update email/phone.

**Done! 🎉** Your portfolio is now personalized.

## 10-Minute Customization

### Change Colors

Edit `tailwind.config.js` (line 8-12):

```javascript
colors: {
  primary: {
    400: '#hex-color',     // Lighter shade
    500: '#hex-color',     // Main color
    600: '#hex-color',     // Darker shade
  },
}
```

Common colors:
- Blue: `#3b82f6`
- Purple: `#8b5cf6`
- Pink: `#ec4899`
- Green: `#10b981`

### Update Hero Message

In `index.html`, change:
```html
<title>Kishore - Full Stack Developer</title>
```

### Customize Navigation

In `src/utils/constants.js`, update:
```javascript
export const navigationLinks = [
  { name: 'Home', href: 'hero' },
  { name: 'About', href: 'about' },
  // Add your custom sections here
]
```

## Common Tasks

### Add Project Image
1. Find image URL (from Unsplash, Pexels, or your own)
2. Update `image` field in `projects` array
3. Images auto-resize to fit

### Update Skills
In `src/utils/constants.js`:
```javascript
export const skills = [
  {
    category: 'Your Category',
    items: ['Skill 1', 'Skill 2', 'Skill 3'],
    percentage: 85,  // Your proficiency %
  },
]
```

### Change Theme (Dark/Light)
Click the moon/sun button in top-right corner. It auto-saves to browser.

### Add New Section
1. Create `src/components/YourSection.jsx`
2. Add to `App.jsx`
3. Add to navigation links
4. Add content to that component

### Change Fonts
In `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

body {
  font-family: 'YourFont', sans-serif;
}
```

## Build for Production

```bash
# Create optimized build
npm run build

# Preview production version
npm run preview
```

Output files are in `dist/` folder.

## Deploy to Vercel (1 minute)

```bash
npm install -g vercel
vercel
```

Follow prompts. Your site is live! 🚀

## Deploy to Netlify (Drag & Drop)

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag `dist` folder to Netlify
4. Done!

## Project Structure Quick Ref

```
src/
├── components/      # All page sections
├── utils/
│   ├── constants.js # Your data (EDIT THIS!)
│   └── animations.js
├── App.jsx         # Main component
├── main.jsx
└── index.css       # Global styles
```

## File Quick Links

| File | Purpose | Edit? |
|------|---------|-------|
| `src/utils/constants.js` | Portfolio content | ✅ YES |
| `tailwind.config.js` | Colors & theme | ✅ YES |
| `index.html` | Page title & SEO | ✅ YES |
| `src/index.css` | Global styles | ⚠️ Optional |
| `src/App.jsx` | Structure | ❌ No |

## Troubleshooting

### Port 3000 in use?
```bash
npm run dev -- --port 3001
```

### Styles not loading?
```bash
rm -rf dist
npm run dev
```

### Build errors?
```bash
rm -rf node_modules
npm install
npm run build
```

### Animations not smooth?
Check browser DevTools Performance tab. Usually not an issue on modern browsers.

## Next Steps

1. ✅ Start dev server (`npm run dev`)
2. ✅ Update constants.js with your data
3. ✅ Customize colors in tailwind.config.js
4. ✅ Test on mobile (DevTools)
5. ✅ Build for production (`npm run build`)
6. ✅ Deploy to Vercel/Netlify
7. ✅ Share on Twitter, LinkedIn, etc.

## Useful Links

- 📚 [Full README](./README.md)
- 🎨 [Customization Guide](./CUSTOMIZATION_GUIDE.md)
- 🚀 [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- 📁 [Project Structure](./PROJECT_STRUCTURE.md)

## Tips 💡

1. **Use Real Images** - Download from Unsplash, Pexels
2. **Real GitHub Links** - Link to actual repositories
3. **Live Projects** - If possible, deploy your projects
4. **Fresh Content** - Update portfolio quarterly
5. **Mobile First** - Always test on phone
6. **Performance** - Check with Lighthouse
7. **Analytics** - Track visitor engagement
8. **SEO** - Update meta tags

## Example: Complete Customization

### Step 1: Update Profile
```javascript
// In constants.js
export const typingText = [
  'React Developer',
  'Full Stack Engineer',
  'Web Designer',
  'Problem Solver',
]
```

### Step 2: Add Your Projects
```javascript
export const projects = [
  {
    id: 1,
    title: 'My Awesome App',
    description: 'Built with React and Node.js',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: 'MERN',
    image: 'https://images.unsplash.com/...',
    github: 'https://github.com/yourname/project',
    live: 'https://my-project.com',
  },
]
```

### Step 3: Update Colors
```javascript
// In tailwind.config.js
primary: {
  400: '#7c3aed',  // Purple
  500: '#6d28d9',
  600: '#5b21b6',
}
```

### Step 4: Deploy
```bash
npm run build
vercel
```

**Done! 🎊**

## FAQ

**Q: Can I use my own images?**
A: Yes! Upload to Imgur or GitHub and use the URL.

**Q: How do I change animations?**
A: Edit `src/utils/animations.js` - all Framer Motion variants there.

**Q: Can I add more sections?**
A: Yes! Create new component in `src/components/`, add to App.jsx.

**Q: Is it mobile responsive?**
A: Yes! Built mobile-first. Test with DevTools.

**Q: How do I add email notifications?**
A: Use EmailJS (see CUSTOMIZATION_GUIDE.md).

**Q: Can I use different colors?**
A: Yes! Update tailwind.config.js theme colors.

---

**Questions?** Check the full docs:
- [README.md](./README.md)
- [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

**Ready to deploy? 🚀 You got this!**
