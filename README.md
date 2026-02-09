# Cute Crochet Creations 🧶

A playful, yarn-themed single-page website built with React, GSAP, and SVG animations.

## Features

- 🎨 Colorful, handmade aesthetic with soft pastel colors
- ✨ Smooth GSAP animations throughout
- 📱 Mobile-first responsive design
- 🎭 Scroll-triggered animations
- 🧵 SVG-driven illustrations and decorative elements

## Tech Stack

- React (Vite)
- GSAP with ScrollTrigger
- Pure CSS (no UI libraries)
- Inline SVG illustrations

## Development

```bash
npm install
npm run dev
```

## Deployment

This project is configured for GitHub Pages deployment via GitHub Actions.

### Setup Instructions

1. **Enable GitHub Pages in your repository:**
   - Go to your repository settings: `https://github.com/spraymachine/crochet/settings/pages`
   - Under "Source", select **"GitHub Actions"**
   - Save the changes

2. **Push to trigger deployment:**
   ```bash
   git add .
   git commit -m "Configure GitHub Pages deployment"
   git push origin main
   ```

3. **View your site:**
   - After the workflow completes, your site will be available at:
   - `https://spraymachine.github.io/crochet/`

The GitHub Actions workflow will automatically build and deploy your site whenever you push to the `main` branch.

## Local Preview

To preview the production build locally:

```bash
npm run build
npm run preview
```

Note: Make sure to use the preview server, as the built files use the `/crochet/` base path for GitHub Pages.
