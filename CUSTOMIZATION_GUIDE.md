# Portfolio Customization Guide

## 🎯 Quick Customization Steps

### 1. Update Basic Information

Edit `src/utils/constants.js`:

```javascript
// Update your name in Hero section
export const typingText = [
  'Your Profession 1',
  'Your Profession 2',
  'Your Profession 3',
]

// Update contact information
export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourprofile',
  },
  // Add more links
]
```

### 2. Update Project Information

Edit `src/utils/constants.js` - `projects` array:

```javascript
{
  id: 1,
  title: 'Your Project Title',
  description: 'Detailed description of what the project does',
  technologies: ['React', 'Node.js', 'MongoDB'],
  category: 'MERN', // or 'Frontend' or 'AI'
  image: 'https://your-image-url.com/image.jpg',
  github: 'https://github.com/your-repo',
  live: 'https://your-live-site.com',
},
```

### 3. Customize Colors & Styling

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        400: '#your-color',
        500: '#your-color',
      },
      accent: {
        400: '#your-color',
        500: '#your-color',
      },
    },
  },
}
```

### 4. Update Navigation Links

Edit `src/utils/constants.js` - `navigationLinks`:

```javascript
export const navigationLinks = [
  { name: 'Home', href: 'hero' },
  { name: 'About', href: 'about' },
  { name: 'Your Section', href: 'your-section' },
]
```

## 🔧 Advanced Customizations

### Add a New Section

1. Create a new component:
```bash
# Create src/components/YourSection.jsx
```

2. Add animation variants to `src/utils/animations.js`:
```javascript
export const yourSectionVariant = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}
```

3. Import and use in `App.jsx`:
```javascript
import YourSection from './components/YourSection'

// In App.jsx JSX:
<section id="your-section">
  <YourSection />
</section>
```

### Connect Email Service (EmailJS)

1. Install EmailJS:
```bash
npm install @emailjs/browser
```

2. Update `Contact.jsx`:
```javascript
import emailjs from '@emailjs/browser'

// Initialize EmailJS (in useEffect)
emailjs.init(process.env.VITE_EMAIL_PUBLIC_KEY)

// Update form submission
const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await emailjs.send(
      process.env.VITE_EMAIL_SERVICE_ID,
      process.env.VITE_EMAIL_TEMPLATE_ID,
      formData,
      process.env.VITE_EMAIL_PUBLIC_KEY
    )
    setSubmitStatus('success')
  } catch (error) {
    setSubmitStatus('error')
  }
}
```

### Fetch GitHub Repositories

1. Create `src/utils/github.js`:
```javascript
export const fetchGitHubRepos = async (username) => {
  const response = await fetch(`https://api.github.com/users/${username}/repos`)
  return response.json()
}
```

2. Use in `Projects.jsx`:
```javascript
import { fetchGitHubRepos } from '../utils/github'

useEffect(() => {
  fetchGitHubRepos('your-username').then(setProjects)
}, [])
```

### Add Smooth Scroll Behavior

Already included in `src/index.css`:
```css
html {
  scroll-behavior: smooth;
}
```

### Add Analytics

1. Install:
```bash
npm install react-ga4
```

2. Update `main.jsx`:
```javascript
import ReactGA from 'react-ga4'
ReactGA.initialize('GA_ID')
```

## 🎨 Design Customization

### Change Theme Colors

Update `src/index.css`:
```css
.gradient-text {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}

.gradient-btn {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}
```

### Add Custom Fonts

1. Add to `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

body {
  font-family: 'YourFont', sans-serif;
}
```

### Modify Animation Speed

Update Framer Motion transitions:
```javascript
// Slower animations
transition: { duration: 1, delay: 0.2 }

// Faster animations
transition: { duration: 0.3, delay: 0 }
```

## 📱 Responsive Breakpoints

Default Tailwind breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Example usage:
```jsx
<div className="grid md:grid-cols-2 lg:grid-cols-3">
  {/* Content */}
</div>
```

## 🚀 Performance Optimization

### Image Optimization

Use Next.js Image or compress images:
```javascript
// Use optimized images
<img 
  src="image.webp" 
  alt="description"
  loading="lazy"
/>
```

### Code Splitting

Use React.lazy for heavy components:
```javascript
const HeavyComponent = React.lazy(() => import('./components/Heavy'))

<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>
```

### Bundle Size

Install and use:
```bash
npm install --save-dev @vite/plugin-compression
```

## 🔒 Environment Variables

1. Create `.env.local`:
```bash
VITE_API_URL=https://api.example.com
VITE_GITHUB_TOKEN=your_token_here
```

2. Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## 🧪 Testing

Add Vitest (optional):
```bash
npm install --save-dev vitest @testing-library/react
```

## 📊 SEO Optimization

Update `index.html`:
```html
<title>Your Name - Full Stack Developer</title>
<meta name="description" content="Professional portfolio of Your Name...">
<meta name="keywords" content="React, Full Stack, Web Developer">
<meta name="author" content="Your Name">
```

## 🐛 Common Issues & Solutions

### Tailwind styles not working
- Clear dist folder: `rm -rf dist`
- Rebuild: `npm run build`

### Animations not smooth
- Check browser hardware acceleration is enabled
- Reduce animation complexity

### Large build size
- Check unused dependencies
- Use production build: `npm run build`

### Slow initial load
- Optimize images
- Use code splitting
- Enable caching

## 📚 Additional Resources

- [Framer Motion Advanced Guide](https://www.framer.com/motion/)
- [Tailwind CSS Animation](https://tailwindcss.com/docs/animation)
- [React Performance Optimization](https://react.dev/reference/react)
- [Web Performance API](https://developer.mozilla.org/en-US/docs/Web/API/Performance)

## 🎓 Tips & Tricks

1. **Reusable Components** - Create small, focused components
2. **Animation Performance** - Use `transform` and `opacity` for best performance
3. **Mobile Testing** - Always test on real mobile devices
4. **Analytics** - Track user behavior to improve UX
5. **A/B Testing** - Test different color schemes and layouts
6. **Accessibility** - Use semantic HTML and ARIA labels
7. **Backups** - Always backup before major changes

---

For more help, check the main README.md file or create an issue!
