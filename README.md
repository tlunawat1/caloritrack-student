# CaloriTrack - Simple Calorie Tracking for Students

A clean, student-friendly calorie tracking web application built with React and TypeScript. Perfect for college students who want to monitor their daily food intake and maintain healthy eating habits.

![CaloriTrack Dashboard](https://via.placeholder.com/800x400/65a3a3/ffffff?text=CaloriTrack+Dashboard)

## Features

- 🍎 **Food Logging**: Search and log meals with a database of 30+ common foods
- 📊 **Daily Progress**: Visual progress tracking with goal-based progress bars
- 📈 **Weekly Analytics**: View 7-day trends and meal breakdowns
- 👤 **Profile Management**: Set personal calorie goals and track statistics
- 📱 **Mobile Responsive**: Works great on all devices
- 💾 **Offline Support**: Data persists locally using browser storage

## Quick Start

This application runs entirely in the browser with no backend required - perfect for student projects!

### Prerequisites

- Node.js 16+ installed on your machine
- A modern web browser

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/your-username/CaloriTrack-Web.git
   cd CaloriTrack-Web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

That's it! No database setup, no API keys required - the app works out of the box.

## How to Use

### Dashboard
- View your daily calorie progress
- See recent food logs
- Check meal breakdown (breakfast, lunch, dinner, snacks)

### Log Food
1. Type food name in the search box (try "apple", "chicken breast", "pizza")
2. Select from the dropdown suggestions
3. Enter amount and unit (pre-filled with common servings)
4. Choose meal type and click "Log Food"

### Analytics
- View 7-day calorie trends
- See which days you stayed on track
- Check weekly averages and statistics

### Profile
- Set your daily calorie goal (default: 2000 calories)
- Update your name
- View app usage statistics

## Food Database

The app includes 30+ common foods with accurate calorie information:
- Fruits: Apple, Banana, Orange, Strawberries, Grapes
- Vegetables: Broccoli, Carrots, Spinach, Tomatoes
- Proteins: Chicken, Salmon, Eggs, Ground Beef, Tofu
- Grains: Rice, Pasta, Bread, Oatmeal
- Dairy: Milk, Cheese, Yogurt
- Fast Food: Pizza, Hamburger, French Fries
- Snacks: Chips, Nuts, Peanut Butter

## Architecture

```
CaloriTrack/
├── src/
│   ├── components/          # React components
│   │   ├── dashboard/       # Dashboard widgets
│   │   ├── food-logging/    # Food search and logging
│   │   └── layout/         # Navigation and page layout
│   ├── data/               # Food database and search
│   ├── lib/                # Utility functions
│   ├── types/              # TypeScript interfaces
│   └── App.tsx             # Main application component
├── public/                 # Static assets
└── README.md
```

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Phosphor Icons
- **Storage**: Browser localStorage (via Spark KV)
- **Build**: Vite
- **Deployment**: Ready for Vercel, Netlify, or GitHub Pages

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Structure

The app follows modern React best practices:
- Functional components with hooks
- TypeScript for type safety
- Component composition over inheritance
- Separation of concerns (UI, logic, data)

## Deployment

### Deploy to Vercel (Free)

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Import your repository
   - Deploy (no configuration needed)

### Deploy to Netlify (Free)

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist` folder to the deploy area
   - Your app is live!

## Student Development Guide

### 5-Day Sprint Plan (2-3 hours/day)

**Day 1**: Setup & Basic UI
- Clone repository and run locally
- Explore the codebase structure
- Customize colors and branding

**Day 2**: Food Database
- Add more foods to `src/data/foods.ts`
- Test search functionality
- Implement custom food entry

**Day 3**: Enhanced Analytics
- Add monthly view to analytics
- Implement calorie trends
- Add export functionality

**Day 4**: UI Improvements
- Add animations with Framer Motion
- Improve mobile responsiveness
- Add dark mode toggle

**Day 5**: Testing & Deployment
- Write basic component tests
- Deploy to Vercel or Netlify
- Share with friends for feedback

### Extending the App

**Add New Foods**:
```typescript
// In src/data/foods.ts
{ 
  id: "avocado", 
  name: "Avocado", 
  calories_per_100g: 160, 
  category: "fruits",
  common_serving: { amount: 1, unit: "medium (200g)", calories: 320 }
}
```

**Add New Meal Types**:
```typescript
// In src/types/index.ts
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack', 'drink'] as const;
```

**Customize Theme Colors**:
```css
/* In src/index.css */
:root {
  --primary: oklch(0.70 0.15 200); /* Change to your preferred color */
}
```

## Troubleshooting

**App won't start?**
- Make sure Node.js 16+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again

**Data not saving?**
- Check browser console for errors
- Ensure localStorage is enabled in your browser

**Foods not appearing in search?**
- Check spelling - search is case-insensitive but looks for partial matches
- Add custom foods to the database if needed

## Contributing

This is a student-friendly project! Feel free to:
- Add more foods to the database
- Improve the UI/UX design
- Add new features (photo uploads, meal planning, etc.)
- Write tests
- Fix bugs

## License

MIT License - feel free to use this for your student projects!

## Support

Created as a learning project for students. If you need help:
1. Check the troubleshooting section
2. Look at the code comments for guidance
3. Experiment with the components - they're designed to be readable!

---

**Happy coding! 🚀**

*Remember: The best way to learn is by building. Don't hesitate to modify this app and make it your own!*