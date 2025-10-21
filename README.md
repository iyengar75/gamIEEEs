# IEEE HealthCom Quest 2025

An interactive, gamified conference exploration app designed to enhance attendee engagement at the IEEE 2025 HealthCom Conference in Boston, MA.

## Overview

IEEE HealthCom Quest transforms the traditional conference experience into an exciting, point-based adventure. Attendees earn points by attending sessions, completing quizzes, networking with speakers, and unlocking achievement badges. The app encourages exploration, learning, and active participation throughout the three-day conference.

## Features

### Core Gameplay
- **Point System**: Earn points for every activity (sessions, quizzes, networking)
- **Leveling System**: Progress through levels based on accumulated experience
- **Badge Achievements**: Unlock special badges for completing specific milestones
- **Progress Tracking**: Visual progress bars and statistics dashboard

### Conference Schedule
- **Interactive Schedule**: Browse all conference sessions by day
- **Session Details**: View time, speaker, room, duration, and descriptions
- **Session Types**: Keynotes, workshops, panels, technical sessions, and demos
- **Point Rewards**: Each session awards points upon attendance
- **Completion Tracking**: Visual indicators for attended sessions

### Featured Speakers
- **Speaker Profiles**: Meet the conference experts
- **Expertise Tags**: Browse speakers by their specialties
- **Session Count**: See how many sessions each speaker is leading
- **Networking Badge**: Unlock achievement for exploring speakers

### Knowledge Quizzes
- **5 Quiz Questions**: Test your digital health knowledge
- **Multiple Categories**: AI, IoMT, Telemedicine, Wearables, Digital Health
- **Instant Feedback**: Learn from detailed explanations
- **Point Rewards**: Earn 50 points per correct answer
- **Quiz Master Badge**: Complete all quizzes to unlock

### Achievement System
6 Unlockable Badges:
1. **First Steps** (🎯): Attend your first session
2. **On Fire!** (🔥): Attend 3 sessions in a row
3. **Quiz Master** (🧠): Complete all quizzes
4. **Networking Pro** (🤝): Visit the speakers section
5. **Point Collector** (💎): Earn 500 points
6. **Conference Hero** (🏆): Earn 1000 points

## Conference Information

**Event**: IEEE HealthCom 2025
**Dates**: June 9-11, 2025
**Location**: Boston, MA

### Conference Themes
- **Day 1**: Digital Health Innovation
- **Day 2**: Telemedicine & Remote Care
- **Day 3**: Wearables & Health Monitoring

## Technology Stack

- **Frontend Framework**: React 18+
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **UI Components**: Custom glass-morphism design

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn
- React 18+
- Tailwind CSS configured

### Quick Start

#### Method 1: React App (Recommended)

```bash
# Install dependencies
npm install react react-dom lucide-react

# Copy component to your project
cp healthcom-quest.jsx src/components/HealthComQuest.jsx

# Import in your App.js
import HealthComQuest from './components/HealthComQuest';

function App() {
  return <HealthComQuest />;
}
```

#### Method 2: Vite (Fastest)

```bash
# Create new Vite project
npm create vite@latest healthcom-quest -- --template react
cd healthcom-quest
npm install
npm install lucide-react

# Replace src/App.jsx with healthcom-quest.jsx
cp healthcom-quest.jsx src/App.jsx

# Run dev server
npm run dev
```

#### Method 3: Next.js

```bash
# Create Next.js project
npx create-next-app@latest healthcom-quest
cd healthcom-quest
npm install lucide-react

# Add component to app directory
cp healthcom-quest.jsx app/healthcom-quest.jsx

# Run dev server
npm run dev
```

#### Method 4: Standalone HTML (Quick Demo)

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

See QUICKSTART.md for detailed setup instructions.

## Customization

### Change Theme Colors

```javascript
// Find in component and modify:
'from-blue-900 via-purple-900 to-blue-900'
// Change to:
'from-green-900 via-teal-900 to-green-900'
```

### Modify Point Values

```javascript
// In conferenceDays array:
points: 100  // Change to desired value
```

### Add Session Types

```javascript
const sessionColors = {
  'keynote': 'bg-purple-500/20 border-purple-500/50',
  'workshop': 'bg-green-500/20 border-green-500/50',
  'your-type': 'bg-orange-500/20 border-orange-500/50'  // Add new type
};
```

### Add Conference Logo

```javascript
// Replace Brain icon in HomeScreen component:
<Brain className="w-16 h-16" />
// With:
<img src="/your-logo.png" className="w-16 h-16" />
```

## Game Mechanics

### Point System
- **Keynote Sessions**: 100 points
- **Workshop Sessions**: 150 points
- **Technical Sessions**: 120-130 points
- **Panel Discussions**: 80 points
- **Demo Sessions**: 90 points
- **Quiz Questions**: 50 points each

### Level Progression
- **Level 1**: 0 points
- **Level 2**: 200 points
- **Level 3**: 400 points
- **Level 4**: 600 points
- **Level 5**: 800 points
- **Level 6+**: Every 200 points

### Badge Requirements
| Badge | Requirement | Icon |
|-------|------------|------|
| First Steps | Attend 1 session | 🎯 |
| On Fire! | Attend 3 sessions | 🔥 |
| Quiz Master | Complete all quizzes | 🧠 |
| Networking Pro | Visit speakers page | 🤝 |
| Point Collector | Earn 500 points | 💎 |
| Conference Hero | Earn 1000 points | 🏆 |

## User Interface

### Screen Navigation
1. **Home Screen**: Dashboard with stats and navigation
2. **Schedule Screen**: Browse and attend sessions
3. **Speakers Screen**: Explore speaker profiles
4. **Quiz Screen**: Answer knowledge questions
5. **Badges Screen**: View achievements

### Design Features
- **Glass-morphism UI**: Modern frosted glass effects
- **Gradient Backgrounds**: Dynamic blue-purple color schemes
- **Smooth Animations**: Hover effects and transitions
- **Responsive Design**: Mobile-first approach
- **Progress Indicators**: Visual feedback for all actions

## Advanced Features

### Local Storage (Optional Enhancement)

```javascript
// Save progress
useEffect(() => {
  localStorage.setItem('healthcom-progress', JSON.stringify({
    score,
    completedSessions: Array.from(completedSessions),
    unlockedBadges: Array.from(unlockedBadges)
  }));
}, [score, completedSessions, unlockedBadges]);

// Load progress
useEffect(() => {
  const saved = localStorage.getItem('healthcom-progress');
  if (saved) {
    const data = JSON.parse(saved);
    setScore(data.score);
    setCompletedSessions(new Set(data.completedSessions));
    setUnlockedBadges(new Set(data.unlockedBadges));
  }
}, []);
```

### Analytics Integration

```javascript
// Track events
const trackEvent = (eventName, eventData) => {
  if (window.gtag) {
    window.gtag('event', eventName, eventData);
  }
};

// Usage
trackEvent('session_completed', { sessionId, points });
```

### Social Sharing

```javascript
const shareScore = async () => {
  if (navigator.share) {
    await navigator.share({
      title: 'IEEE HealthCom Quest',
      text: `I scored ${score} points at HealthCom 2025!`,
      url: window.location.href
    });
  }
};
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
# Build your app
npm run build

# Drag 'build' folder to netlify.com/drop
```

### GitHub Pages

```bash
npm install --save-dev gh-pages

# Add to package.json:
"homepage": "https://yourusername.github.io/healthcom-quest",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

## Mobile PWA Setup

### manifest.json

```json
{
  "name": "IEEE HealthCom Quest 2025",
  "short_name": "HealthCom Quest",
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

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Component memoization for speaker cards
- Lazy loading for images
- CSS transitions over JavaScript animations
- Efficient state management with hooks

## Troubleshooting

### Icons Not Showing
```bash
npm install lucide-react --save
```

### Styles Not Applying
Check Tailwind configuration:
```javascript
// tailwind.config.js
content: ["./src/**/*.{js,jsx,ts,tsx}"]
```

### Component Won't Render
Ensure React 18+:
```bash
npm install react@latest react-dom@latest
```

## Future Enhancements

- [ ] Real-time leaderboard with Firebase
- [ ] QR code scanning for session check-in
- [ ] Push notifications for upcoming sessions
- [ ] Social features (friend challenges)
- [ ] AR features for venue navigation
- [ ] Integration with conference app backend
- [ ] Multi-language support
- [ ] Accessibility improvements (WCAG 2.1 AA)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for your conferences and events.

## Support

For questions or support:
- Check the QUICKSTART.md guide
- Review inline code comments
- Open an issue on GitHub

## Acknowledgments

Built for the IEEE HealthCom 2025 conference community.

---

**Made with ❤️ for IEEE HealthCom 2025**

Transform your conference experience with gamification!
