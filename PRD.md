# CaloriTrack - Product Requirements Document

A simple, student-friendly calorie tracking web application that helps college students monitor their daily food intake and maintain healthy eating habits.

**Experience Qualities:**
1. **Intuitive** - Clean interface that requires minimal learning curve for busy students
2. **Reliable** - Consistent tracking with offline support and data persistence
3. **Encouraging** - Positive feedback system that motivates healthy eating habits

**Complexity Level**: Light Application (multiple features with basic state)
- Multiple interconnected features (logging, tracking, analytics) with persistent user data and goal management

## Essential Features

### Food Logging System
- **Functionality**: Log food intake via text search or photo upload
- **Purpose**: Enable quick, accurate calorie tracking for busy students
- **Trigger**: Click "Log Food" button or upload photo
- **Progression**: Select food → Enter portion → Choose meal type → Save entry → View updated daily total
- **Success criteria**: Food entries save correctly and contribute to daily calorie count

### Daily Progress Tracking
- **Functionality**: Visual progress bar showing calories consumed vs daily goal
- **Purpose**: Provide immediate feedback on daily nutrition progress
- **Trigger**: Automatic calculation on page load and after logging food
- **Progression**: View dashboard → See progress bar → Check remaining calories → Plan next meals
- **Success criteria**: Progress updates in real-time and persists across sessions

### Weekly Analytics
- **Functionality**: Charts showing 7-day calorie trends and meal distribution
- **Purpose**: Help users identify patterns and make informed dietary decisions
- **Trigger**: Navigate to History/Analytics section
- **Progression**: Open analytics → View weekly bar chart → See meal breakdown pie chart → Gain insights
- **Success criteria**: Charts accurately reflect logged data and provide actionable insights

### Goal Management
- **Functionality**: Set and adjust daily calorie targets
- **Purpose**: Personalize tracking to individual health goals
- **Trigger**: Access profile settings
- **Progression**: Open profile → Modify calorie goal → Save changes → See updated progress tracking
- **Success criteria**: Goal changes immediately affect progress calculations

## Edge Case Handling

- **No internet connection**: Use localStorage to cache entries, sync when online
- **Failed food recognition**: Fallback to manual text entry with search suggestions
- **Missing food data**: Allow custom food entry with manual calorie input
- **Exceeded daily goal**: Show encouraging message rather than negative feedback
- **Empty data states**: Display helpful prompts to guide first-time usage

## Design Direction

The design should feel clean, modern, and approachable - like a friendly study companion rather than a clinical health tool. Minimal interface with plenty of white space to reduce cognitive load for stressed students.

## Color Selection

Complementary (opposite colors) - Using calming blue-green as primary with warm orange accents to create visual interest while maintaining a health-focused, energetic feel.

- **Primary Color**: Fresh Blue-Green (oklch(0.65 0.15 180)) - Communicates health, freshness, and calm focus
- **Secondary Colors**: Soft Gray (oklch(0.95 0.02 180)) for backgrounds, maintaining clean aesthetics
- **Accent Color**: Warm Orange (oklch(0.70 0.15 40)) for progress indicators and call-to-action elements
- **Foreground/Background Pairings**: 
  - Background (White #FFFFFF): Dark Gray text (oklch(0.25 0.02 180)) - Ratio 12.6:1 ✓
  - Card (Light Gray oklch(0.98 0.01 180)): Dark Gray text (oklch(0.25 0.02 180)) - Ratio 11.8:1 ✓
  - Primary (Blue-Green oklch(0.65 0.15 180)): White text (oklch(1 0 0)) - Ratio 4.9:1 ✓
  - Accent (Warm Orange oklch(0.70 0.15 40)): Dark Gray text (oklch(0.25 0.02 180)) - Ratio 5.2:1 ✓

## Font Selection

Typography should convey approachability and clarity - modern sans-serif that's easy to scan quickly between classes.

- **Typographic Hierarchy**: 
  - H1 (App Title): Inter Bold/32px/tight letter spacing for strong brand presence
  - H2 (Section Headers): Inter Semibold/24px/normal spacing for clear content organization
  - H3 (Card Titles): Inter Medium/18px/normal spacing for component hierarchy
  - Body Text: Inter Regular/16px/relaxed line height for comfortable reading
  - Small Text (Labels): Inter Medium/14px/tight spacing for UI elements

## Animations

Subtle, purposeful animations that provide feedback without distracting from the core task of logging food efficiently.

- **Purposeful Meaning**: Motion should feel natural and supportive, like gentle encouragement rather than flashy effects
- **Hierarchy of Movement**: Progress bar fills deserve animation focus as they represent achievement; secondary animations for hover states and transitions

## Component Selection

- **Components**: 
  - Cards for food entries and daily summary
  - Progress bars for calorie tracking
  - Forms with Input, Select, and Button components
  - Charts using recharts integration
  - Dialog for photo upload workflow
- **Customizations**: 
  - Food search autocomplete component
  - Photo upload drag-and-drop area
  - Custom progress indicators with goal markers
- **States**: 
  - Buttons show loading states during API calls
  - Inputs provide real-time validation feedback
  - Empty states guide users toward first actions
- **Icon Selection**: 
  - Camera for photo upload
  - Plus for adding foods
  - Calendar for date navigation
  - TrendingUp for analytics
- **Spacing**: Consistent 4/8/16/24px spacing scale using Tailwind's spacing system
- **Mobile**: Stack cards vertically, collapse navigation to hamburger menu, optimize touch targets for mobile food logging