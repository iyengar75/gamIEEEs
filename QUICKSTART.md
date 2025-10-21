# IEEE HealthCom Quest - Quick Start Guide

Get your conference game app up and running in minutes!

## Choose Your Setup Method

### Method 1: React App (Recommended) ⚛️

Perfect for integrating into existing React projects.

**Step 1: Install Dependencies**
```bash
npm install react react-dom lucide-react
# or with yarn
yarn add react react-dom lucide-react
```

**Step 2: Add Tailwind CSS** (if not already configured)
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Edit `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add to your `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Step 3: Create Component File**
```bash
# Copy healthcom-quest.jsx to your src folder
cp healthcom-quest.jsx src/components/HealthComQuest.jsx
```

**Step 4: Import and Use**
```javascript
// In your App.js or App.jsx
import HealthComQuest from './components/HealthComQuest';

function App() {
  return (
    <div className="App">
      <HealthComQuest />
    </div>
  );
}

export default App;
```

**Step 5: Run Your App**
```bash
npm start
```

Visit `http://localhost:3000` to see your conference app!

---

### Method 2: Vite (Lightning Fast) ⚡

Best for new projects - super fast hot module replacement.

**Step 1: Create Vite Project**
```bash
npm create vite@latest healthcom-quest -- --template react
cd healthcom-quest
npm install
npm install lucide-react
```

**Step 2: Replace src/App.jsx**
```bash
cp healthcom-quest.jsx src/App.jsx
```

**Step 3: Update src/main.jsx**
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Step 4: Ensure Tailwind is in index.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Step 5: Run Development Server**
```bash
npm run dev
```

Open `http://localhost:5173` - enjoy blazing fast reload!

---

### Method 3: Next.js (Full-Stack Ready) 🔺

Ideal if you plan to add backend features later.

**Step 1: Create Next.js Project**
```bash
npx create-next-app@latest healthcom-quest
# Choose: TypeScript (No), ESLint (Yes), Tailwind (Yes), App Router (Yes)
cd healthcom-quest
npm install lucide-react
```

**Step 2: Add Component**
```bash
cp healthcom-quest.jsx app/healthcom-quest.jsx
```

**Step 3: Create Page**

For App Router (`app/page.js`):
```javascript
import HealthComQuest from './healthcom-quest';

export default function Home() {
  return <HealthComQuest />;
}
```

Or for Pages Router (`pages/index.js`):
```javascript
import HealthComQuest from '../components/healthcom-quest';

export default function Home() {
  return <HealthComQuest />;
}
```

**Step 4: Run Development Server**
```bash
npm run dev
```

Navigate to `http://localhost:3000`

---

### Method 4: Standalone HTML (Instant Demo) 🚀

No build tools needed - perfect for quick testing!

**Step 1: Create `index.html`**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IEEE HealthCom Quest 2025</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel" src="healthcom-quest.jsx"></script>
    <script type="text/babel">
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<HealthComQuest />);
    </script>
</body>
</html>
```

**Step 2: Open in Browser**
```bash
# Simple HTTP server
python -m http.server 8000
# or
npx serve
```

Visit `http://localhost:8000`

---

### Method 5: CodeSandbox (Zero Install) 🌐

Test online instantly - great for sharing demos.

**Step 1:** Go to [codesandbox.io](https://codesandbox.io)

**Step 2:** Create new React sandbox

**Step 3:** Install Dependencies
- Click "Dependencies" in left sidebar
- Add `lucide-react`

**Step 4:** Copy Code
- Replace `App.js` content with `healthcom-quest.jsx` code

**Step 5:** Share!
- Click "Share" button to get shareable link

---

## Quick Customization Guide

### Change Colors 🎨

Find and replace gradient classes:
```javascript
// Current
'from-blue-900 via-purple-900 to-blue-900'

// New theme examples
'from-green-900 via-teal-900 to-green-900'  // Green
'from-red-900 via-orange-900 to-red-900'    // Warm
'from-indigo-900 via-blue-900 to-purple-900' // Cool
```

### Add Your Logo 🏢

Replace the Brain icon in HomeScreen:
```javascript
// Find this line
<Brain className="w-16 h-16 text-blue-400" />

// Replace with
<img src="/your-logo.png" alt="Logo" className="w-16 h-16" />
```

### Modify Points 💎

Change point values in `conferenceDays` array:
```javascript
points: 100  →  points: 200  // Double the points!
```

### Add New Sessions 📅

In the `conferenceDays` array:
```javascript
{
  id: 'session-new',
  time: '03:00 PM',
  title: 'Your New Session Title',
  speaker: 'Dr. Your Speaker',
  type: 'workshop',  // keynote, workshop, panel, technical, demo
  points: 150,
  duration: '90 min',
  room: 'Room Name',
  description: 'Session description here',
  locked: false
}
```

### Add New Quiz Questions ❓

In the `quizQuestions` array:
```javascript
{
  id: 'q6',
  category: 'Your Category',
  question: 'Your question here?',
  options: [
    'Option A',
    'Option B',
    'Option C',
    'Option D'
  ],
  correct: 0,  // Index of correct answer (0-3)
  points: 50,
  explanation: 'Explanation of the correct answer.'
}
```

---

## Mobile PWA Setup (Optional) 📱

Transform your app into an installable mobile experience.

**Step 1: Create `public/manifest.json`**
```json
{
  "name": "IEEE HealthCom Quest 2025",
  "short_name": "HealthCom",
  "description": "Interactive conference exploration game",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1e293b",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

**Step 2: Create `public/service-worker.js`**
```javascript
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('healthcom-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/healthcom-quest.jsx'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
```

**Step 3: Register Service Worker**

In your `index.html` or `main.js`:
```javascript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(() => console.log('Service Worker registered'))
    .catch((err) => console.log('Service Worker registration failed', err));
}
```

---

## Troubleshooting 🔧

### Issue: Icons Not Showing
**Solution:**
```bash
npm install lucide-react --save
# Restart dev server
```

### Issue: Styles Not Applying
**Solution:** Check Tailwind config includes your files
```javascript
// tailwind.config.js
content: ["./src/**/*.{js,jsx,ts,tsx}"]
```

### Issue: Component Won't Render
**Solution:** Ensure React 18+
```bash
npm install react@latest react-dom@latest
```

### Issue: Build Errors
**Solution:** Verify all imports
```javascript
// These should be at the top of healthcom-quest.jsx
import React, { useState, useEffect } from 'react';
import { Award, Calendar, Users, Brain, ... } from 'lucide-react';
```

### Issue: Blank Screen
**Solution:** Check browser console for errors
```bash
# Open browser DevTools (F12)
# Look for error messages in Console tab
```

---

## Deployment Options 🚀

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
# Follow prompts
```

### Netlify (Drag & Drop)
1. Build: `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag `build` folder

### GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://yourusername.github.io/healthcom-quest",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

---

## Testing Checklist ✅

Before going live:

- [ ] App loads without console errors
- [ ] All 5 screens are accessible
- [ ] Sessions award points correctly
- [ ] Quiz questions work properly
- [ ] Badges unlock at right thresholds
- [ ] Responsive on mobile (< 768px)
- [ ] Responsive on tablet (768-1024px)
- [ ] Works on Chrome, Firefox, Safari
- [ ] Touch interactions smooth
- [ ] No animation lag

---

## Pro Tips 💡

1. **Performance**: Add React.memo() to speaker cards
2. **Persistence**: Use localStorage to save progress
3. **Sharing**: Integrate Web Share API
4. **Sound**: Add Howler.js for audio feedback
5. **Analytics**: Add Google Analytics tracking
6. **Backend**: Connect Firebase for leaderboards

---

## What's Next?

1. ✅ Get the app running (you're here!)
2. 🎨 Customize colors and branding
3. 📝 Update conference data
4. 🧪 Test on multiple devices
5. 🚀 Deploy to production
6. 📱 Share with attendees!

---

## Need More Help?

- 📖 Check the main [README.md](README.md) for detailed docs
- 💬 Review inline comments in `healthcom-quest.jsx`
- 🐛 Open an issue on GitHub
- 🌐 Test in CodeSandbox first for debugging

---

**Ready to Launch! 🎉**

Your conference is about to become an unforgettable gamified experience!
