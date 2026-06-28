# Raw Power - Strength Training Gym

A dark luxury, brutalist-inspired marketing website for Raw Power, a 24/7 strength training gym. Built with modern web technologies and designed for serious lifters.

## 🚀 Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with hooks support
- 🔷 **TypeScript** - Type safety and better DX
- 🎨 **TailwindCSS** - Utility-first CSS framework with custom brutalist design system
- 🎯 **Lucide React** - Beautiful, consistent icons
- 🎭 **Google Fonts** - Bebas Neue (headings) and Work Sans (body)
- ✨ **Scroll Animations** - Intersection Observer-based reveal animations
- 📱 **Fully Responsive** - Mobile-first design with hamburger navigation

## 🎨 Design System

### Color Palette
- **Primary:** Electric amber (#FF6B00) - CTAs and accents
- **Background:** Near-black (#0D0D0D) - Main background
- **Surface:** Charcoal (#1F1F1F) - Cards and panels
- **Text:** Off-white (#F5F5F5) - Primary text
- **Text Muted:** Cool gray (#9CA3AF) - Secondary text

### Typography
- **Headings:** Bebas Neue - Bold, uppercase, industrial
- **Body:** Work Sans - Clean, readable, professional

### Design Philosophy
- Dark luxury meets industrial brutalism
- Sharp corners, no rounded borders
- Strong 2px borders with amber glow on hover
- Asymmetric layouts and full-bleed imagery
- Scroll-triggered fade-up animations with stagger

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Sticky navigation with mobile menu
│   │   ├── HeroSection.tsx  # Full-viewport hero with asymmetric split
│   │   ├── WhySection.tsx   # Three proof cards with icons
│   │   ├── PricingSection.tsx # Three-tier pricing table
│   │   ├── ClassesSection.tsx # Class schedule grid
│   │   ├── FacilitySection.tsx # Photo gallery with lightbox
│   │   ├── ContactSection.tsx # Contact form and info
│   │   └── Footer.tsx       # Footer with links and social
│   ├── lib/
│   │   └── siteContent.ts   # All site copy and data (typed)
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with custom properties
├── index.html               # HTML entry point with SEO meta tags
├── tailwind.config.js       # Custom design system configuration
└── vite.config.ts           # Vite configuration
```

## 🎯 Key Features

### Sections
1. **Header** - Sticky navigation with smooth scroll anchors
2. **Hero** - Full-viewport asymmetric split layout
3. **Why Raw Power** - Three-column proof cards with stats
4. **Memberships** - Pricing table with feature comparison
5. **Classes** - Schedule grid with class imagery
6. **Facility** - Photo gallery with lightbox viewer
7. **Contact** - Split layout with map, info, and form
8. **Footer** - Links, contact info, hours, and social

### Animations
- Scroll reveal animations using Intersection Observer
- Staggered fade-up on card grids
- Hover states on buttons, cards, and images
- Smooth anchor scrolling

### Accessibility
- Semantic HTML structure
- ARIA labels on icon-only buttons
- Keyboard navigation support (Esc, Arrow keys in lightbox)
- Sufficient color contrast (WCAG AA)
- Visible focus states

## 🚀 Deployment

This site is optimized for deployment on Vercel:

1. Connect your repository to Vercel
2. Vercel will auto-detect Vite configuration
3. Build command: `vite build`
4. Output directory: `dist`

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts` for easy updates:
- Brand information
- Navigation links
- Section headings and copy
- Pricing plans
- Class schedules
- Contact information
- Footer links

## 🤝 Built With

- **Design System:** Dark luxury brutalism with electric amber accents
- **Fonts:** Bebas Neue (headings), Work Sans (body)
- **Icons:** Lucide React
- **Images:** Unsplash (fitness/gym photography)

---

**Raw Power** - No excuses. Just results. 💪
