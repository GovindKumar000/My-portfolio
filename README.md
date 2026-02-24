# Govind Kumar - Portfolio Website

A modern, fully responsive portfolio website built with React, Tailwind CSS, and Framer Motion.

## Features

- ✨ Modern and clean design
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations with Framer Motion
- 📊 Animated skill progress bars
- 🎯 Project cards with hover effects and modal popups
- 📝 Contact form with validation
- 🚀 Sticky navbar with smooth scrolling
- ⚡ Fast performance with Vite

## Tech Stack

- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Build Tool:** Vite
- **Deployment:** Vercel

## Project Structure

```
portfolio-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project folder:
```bash
cd "c:\Users\govin\OneDrive\Desktop\portfolio react"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## Deployment on Vercel

### Method 1: Using Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Method 2: Using Vercel Dashboard (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)

3. Click "Add New Project"

4. Import your GitHub repository

5. Configure project:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

6. Click "Deploy"

Your portfolio will be live in minutes! 🚀

## Customization

### Update Personal Information

Edit the content in respective component files:
- **Hero.jsx** - Name, role, introduction
- **About.jsx** - Education and internship details
- **Skills.jsx** - Technical skills and proficiency levels
- **Projects.jsx** - Project details and links
- **Achievements.jsx** - Achievements and recognition
- **Contact.jsx** - Contact information

### Change Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',    // Change primary color
      secondary: '#8b5cf6',  // Change secondary color
    },
  },
}
```

### Add Your Links

Update social media links in:
- **Hero.jsx** - GitHub, LinkedIn, Email
- **Projects.jsx** - Project GitHub and live demo links

## Performance Optimization

- ✅ Code splitting with React lazy loading
- ✅ Optimized images
- ✅ Minimal bundle size
- ✅ Fast page load with Vite
- ✅ Smooth animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

**Govind Kumar**
- Email: govind@example.com
- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]

---

Made with ❤️ by Govind Kumar
