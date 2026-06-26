# Beast Gym — Responsive Landing Page

A close recreation of the "Beast" gym Figma design, built with **React + Vite + Tailwind CSS**. Includes the Landing Page and Coach Detail page, fully responsive across mobile, tablet, and desktop.

## Tech Stack
- React 18
- Vite
- Tailwind CSS
- React Router DOM

## Folder Structure
```
src/
  components/
    layout/        # Header, Footer (shared across pages)
    sections/       # Page sections: Hero, About, Facilities, Calculator,
                     CoachProfile, CoachIntro, InstagramFeed
    ui/             # Reusable atoms: Button, Input, SectionHeading,
                     FacilityCard, SkillBar
  pages/
    LandingPage.jsx
    CoachDetailPage.jsx
  App.jsx           # Routes
  main.jsx
  index.css
```

## Getting Started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Pages
- `/` — Landing page (Hero, About, Facilities, BMI Calculator)
- `/coach` — Coach detail page (Profile, Intro, Skills, Instagram feed)

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```
Or via dashboard: Import the GitHub repo at vercel.com/new — Vercel auto-detects Vite, build command `npm run build`, output dir `dist`.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```
Or via dashboard: New site from Git -> build command `npm run build`, publish directory `dist`.

Since this is a single-page app with client-side routing, add a `_redirects` file in `public/` with:
```
/*  /index.html  200
```
(already included in this project for Netlify; Vercel handles SPA routing automatically for Vite.)

## Notes
- Images are sourced from Unsplash as design placeholders (swap with brand assets if available).
- Colors, type scale, and spacing tokens are centralized in `tailwind.config.js`.
