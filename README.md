# CarePlus Multispeciality Clinic Website

A modern, professional, and fully responsive React.js website for CarePlus Multispeciality Clinic in Ahmedabad, Gujarat.

## Features

- **Animated Preloader** - Medical heartbeat pulse animation with progress bar
- **Sticky Navbar** - Transparent to solid on scroll with mobile responsive menu
- **Hero Section** - Animated stats, floating medical icons, doctor image with verification badge
- **Services Section** - 6 medical service cards with hover animations and color coding
- **Why Choose Us** - Feature grid with experience badge overlay
- **Doctor Profile** - Full profile with specializations, stats, and availability indicator
- **Appointment Booking** - Fully functional form with validation, loading states, and success message
- **Testimonials Slider** - Auto-playing carousel with navigation dots and arrows
- **FAQ Accordion** - Animated expand/collapse with smooth transitions
- **Gallery** - Hover zoom effect with title overlays
- **Contact Section** - Contact info cards with embedded Google Maps
- **Footer** - Multi-column layout with social links
- **Scroll to Top** - Floating button appears on scroll
- **Scroll Reveal** - Sections animate in as you scroll down

## Business Details

- **Clinic:** CarePlus Multispeciality Clinic
- **Doctor:** Dr. Rajesh Mehta (MBBS, MD)
- **Experience:** 25+ Years
- **Location:** Navrangpura, Ahmedabad, Gujarat
- **Phone:** +91 98765 43210
- **Email:** info@careplusclinic.com

## Tech Stack

- React 18 (Functional Components + Hooks)
- react-icons for medical/healthcare icons
- CSS-in-JS (inline styles with CSS variables)
- Inter font from Google Fonts
- Unsplash images for realistic clinic visuals

## Setup Instructions

### Option 1: Create React App (Recommended)

```bash
# Create new React app
npx create-react-app careplus-clinic
cd careplus-clinic

# Install react-icons
npm install react-icons

# Replace src/App.js with the provided App.jsx content
# Replace src/index.js with the provided index.js content
# Replace public/index.html with the provided index.html content

# Start the app
npm start
```

### Option 2: Vite (Faster)

```bash
npm create vite@latest careplus-clinic -- --template react
cd careplus-clinic
npm install
npm install react-icons

# Copy the provided files into src/ and public/
npm run dev
```

## File Structure

```
careplus-clinic/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          (Main application - all components)
│   └── index.js         (Entry point)
├── package.json
└── README.md
```

## Deployment

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag the `build` folder to Netlify

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"
npm run deploy
```

## Customization

- **Colors:** Edit CSS variables in the GlobalStyles component
- **Images:** Replace Unsplash URLs with your own clinic photos
- **Content:** Update business details, doctor info, and services in respective components
- **Contact:** Update phone, email, and address in ContactSection and Footer

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile responsive (iOS Safari, Chrome Mobile)
- IE11 not supported

## License

This project is created for demonstration purposes for CarePlus Multispeciality Clinic.
