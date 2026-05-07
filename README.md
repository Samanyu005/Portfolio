# Samanyu Singh - 3D Portfolio Website

A stunning, modern 3D portfolio website built with Next.js 14, React Three Fiber, and TailwindCSS.

## 🚀 Features

- **3D Interactive Elements**: Floating spheres, particle fields, and animated models using React Three Fiber
- **Smooth Animations**: Powered by Framer Motion for silky smooth transitions
- **Responsive Design**: Fully responsive across all devices
- **Modern UI**: Glassmorphism effects, gradient text, and glow effects
- **Performance Optimized**: Lazy loading, code splitting, and optimized 3D rendering

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **3D Graphics**: React Three Fiber, Three.js, @react-three/drei
- **Styling**: TailwindCSS
- **Animations**: Framer Motion, GSAP
- **State Management**: Zustand
- **Icons**: React Icons
- **TypeScript**: Full type safety

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/samanyu/portfolio.git
cd samanyu-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
samanyu-portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── CanvasWrapper.tsx
│   │   │   ├── FloatingRings.tsx
│   │   │   ├── FloatingSphere.tsx
│   │   │   ├── HeroModel.tsx
│   │   │   ├── ParticleField.tsx
│   │   │   ├── SkillIcon3D.tsx
│   │   │   ├── StarsBackground.tsx
│   │   │   └── Text3DModel.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Skills.tsx
│   │   └── ui/
│   │       ├── Footer.tsx
│   │       ├── Loader.tsx
│   │       ├── Navbar.tsx
│   │       └── ScrollToTop.tsx
│   └── constants/
│       └── index.ts
├── public/
│   ├── fonts/
│   └── projects/
├── tailwind.config.ts
└── package.json
```

## 🎨 Customization

### Colors
Edit the color palette in `tailwind.config.ts`:
- Primary: `#915EFF` (Purple)
- Secondary: `#aaa6c3` (Light gray)
- Accent: `#00CEF7` (Cyan)

### Content
Update your personal information in `src/constants/index.ts`:
- Personal details
- Skills
- Experience
- Projects
- Education

## 📱 Sections

1. **Hero**: 3D animated intro with floating icosahedron
2. **About**: Personal summary and service cards
3. **Skills**: Technical skills with animated progress bars
4. **Experience**: Timeline of work experience
5. **Projects**: Featured projects with hover effects
6. **Education**: Academic background
7. **Contact**: Contact form and social links

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👨‍💻 Author

**Samanyu Singh**
- Email: samanyu005@gmail.com
- LinkedIn: [linkedin.com/in/samanyu-singh-065399251](https://linkedin.com/in/samanyu-singh-065399251)
- Location: Noida, India
