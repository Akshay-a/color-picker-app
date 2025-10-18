# Color Picker App 🎨

A beautiful, interactive color picker built with React and Vite. Features a 2D gradient selector, hue slider, preset colors, and real-time HEX/RGB value display.

## Features

- **2D Color Gradient**: Interactive saturation and brightness selector
- **Hue Slider**: Full spectrum rainbow hue control
- **Preset Colors**: Quick access to commonly used colors
- **Eyedropper Tool**: Pick colors from anywhere on screen (Chrome/Edge 95+)
- **Real-time Values**: Live HEX and RGB color values
- **Responsive Design**: Works beautifully on all screen sizes
- **Modern UI**: Clean, polished interface with smooth animations

## Tech Stack

- React 18
- Vite
- Pure CSS (no additional libraries)
- HSV color model for accurate color calculations

## Local Development

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Deployment to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```
   Follow the prompts to authenticate.

3. **Deploy the project**:
```bash
vercel
```
   - First time: Answer the setup questions (accept defaults or customize)
   - The CLI will provide you with a preview URL

4. **Deploy to Production**:
```bash
vercel --prod
```
   - This creates your production deployment
   - You'll receive a permanent URL to share

### Method 2: Deploy via Vercel Dashboard

1. **Push to GitHub** (if you haven't already):
```bash
git init
git add .
git commit -m "Initial commit: Color Picker app"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Share the URL**:
   - Once deployed, you'll get a URL like: `https://your-project.vercel.app`
   - Share this with your interviewer!

## Quick Deployment Steps Summary

```bash
# 1. Install dependencies
npm install

# 2. Test locally (optional)
npm run dev

# 3. Deploy to Vercel
vercel login
vercel --prod

# 4. Share the URL provided by Vercel CLI
```

## Project Structure

```
react-interview/
├── src/
│   ├── components/
│   │   ├── ColorPicker.jsx      # Main color picker component
│   │   └── ColorPicker.css      # Component styles
│   ├── utils/
│   │   └── colorUtils.js        # Color conversion utilities
│   ├── App.jsx                  # Root component
│   ├── App.css                  # App styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── vercel.json                 # Vercel configuration
└── README.md                   # This file
```

## Browser Compatibility

- **Core Features**: All modern browsers (Chrome, Firefox, Safari, Edge)
- **Eyedropper API**: Chrome/Edge 95+, not supported in Firefox/Safari
  - Falls back gracefully with an alert message

## Notes for Interviewer

This application demonstrates:
- ✅ Modern React hooks (useState, useRef, useEffect)
- ✅ Complex state management
- ✅ Event handling (mouse events, drag operations)
- ✅ Mathematical calculations (HSV to RGB conversion)
- ✅ Responsive design
- ✅ Clean, maintainable code structure
- ✅ Production-ready deployment configuration

## License

MIT - Feel free to use this project for learning or interviews!

