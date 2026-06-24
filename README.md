# Modern Animated Personal Portfolio Website

A stunning, fully responsive personal portfolio website built with React.js, Tailwind CSS, and Framer Motion. Featuring smooth animations, dark/light mode toggle, project filtering, and contact form.

## 🌟 Features

### Core Features
- ✨ **Smooth Animations** - Page load fade-ins, scroll-based animations, and hover effects using Framer Motion
- 🌓 **Dark/Light Mode Toggle** - Seamless theme switching with system preference detection
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop devices
- ♿ **Accessible** - Built with accessibility best practices
- ⚡ **Performance Optimized** - Fast loading times with optimized assets
- 🎨 **Beautiful UI** - Glassmorphism and gradient design patterns

### Components
- **Navbar** - Fixed navigation with smooth scroll and active link highlighting
- **Hero Section** - Animated typing effect and gradient background
- **About Section** - Fade-in animations with personal story and skills
- **Skills Section** - Animated progress bars for skill proficiency
- **Projects Section** - Card-based layout with hover animations, project filtering, and GitHub/Live links
- **Contact Section** - Contact form with validation and social links
- **Footer** - Company info and scroll-to-top button with animations

### Bonus Features
- 🎯 **Project Filtering** - Filter projects by category (MERN, Frontend, AI)
- 🌈 **Animated Backgrounds** - Floating gradient blobs in the background
- 📧 **Contact Form** - Functional contact form with success message
- 🔗 **Social Links** - GitHub, LinkedIn, Twitter, and Email links
- 🎭 **Scroll Animations** - Stagger animations and scroll-into-view effects

## 🛠️ Tech Stack

- **React 18** - UI library with hooks
- **Vite** - Build tool for fast development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **JavaScript ES6+** - Modern JavaScript

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation component
│   │   ├── Hero.jsx             # Hero section with typing effect
│   │   ├── About.jsx            # About me section
│   │   ├── Skills.jsx           # Skills with progress bars
│   │   ├── Projects.jsx         # Projects showcase with filtering
│   │   ├── Contact.jsx          # Contact form and info
│   │   ├── Footer.jsx           # Footer component
│   │   └── ThemeToggle.jsx      # Dark/Light mode toggle
│   ├── utils/
│   │   ├── animations.js        # Framer Motion animation variants
│   │   └── constants.js         # Portfolio data and constants
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles with Tailwind
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── .gitignore                  # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The portfolio will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📝 Customization

### Update Personal Information

Edit `src/utils/constants.js` to update:
- Typing text in hero section
- Skills and proficiency levels
- Project information
- Social media links
- Contact information

### Modify Styles

- **Colors** - Update `tailwind.config.js` theme
- **Global Styles** - Edit `src/index.css`
- **Component Styling** - Modify individual `.jsx` files

### Add/Remove Sections

1. Create a new component in `src/components/`
2. Import it in `App.jsx`
3. Add it as a new section with appropriate ID

### Change Animations

Edit animation variants in `src/utils/animations.js`:
- `slideInUp` - Slide up animation
- `slideInLeft` - Slide left animation
- `slideInRight` - Slide right animation
- `scaleIn` - Scale animation
- `staggerContainer` - Stagger effect for children
- And more...

## 🎨 Design Features

### Color Scheme
- **Primary** - Blue (#3b82f6)
- **Accent** - Pink (#ec4899)
- **Dark Background** - #0a0e27
- **Light Background** - White (#ffffff)

### Typography
- **Headings** - Gradient text effect
- **Body** - Segoe UI, clean and readable
- **Icons** - React Icons library

### Effects
- **Glassmorphism** - Frosted glass effect on cards
- **Gradient Backgrounds** - Linear gradients for modern look
- **Floating Animations** - Subtle floating effects
- **Hover Transforms** - Scale and slide on hover

## 📱 Responsive Design

- **Mobile First** - Designed for mobile first
- **Breakpoints** - Optimized for all screen sizes
- **Touch Friendly** - Easy to interact on touch devices
- **Flexible Layouts** - Grid and flexbox for responsiveness

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus indicators on interactive elements

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages

1. Update `vite.config.js` with `base: '/portfolio/'`
2. Run `npm run build`
3. Push the `dist` folder to GitHub Pages

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips for Better Results

1. **Update Images** - Replace project images with your actual work
2. **Real Links** - Update GitHub and live project links
3. **Personal Content** - Customize all text to reflect your experience
4. **Social Links** - Add your actual social media profiles
5. **Contact Form** - Connect to a backend service like EmailJS or Formspree
6. **SEO** - Update meta tags in `index.html`
7. **Performance** - Optimize images and use lazy loading

## 🔗 Useful Resources

- [React Documentation](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [React Icons](https://react-icons.github.io/react-icons/)

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- --port 3000
```

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styles not loading
Clear Tailwind cache and rebuild:
```bash
rm -rf dist
npm run build
```

## 📞 Support

For questions or issues, please create an issue in the repository.

---

**Made with ❤️ using React & Framer Motion**

Happy coding! 🚀
