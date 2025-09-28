# CaloriTrack - Product Requirements Document

## Core Purpose & Success

**Mission Statement**: CaloriTrack is a simple, student-friendly calorie tracking app that makes nutrition monitoring effortless through manual food search and AI-powered photo analysis.

**Success Indicators**: 
- Students consistently log 3+ meals per day
- High accuracy in calorie estimation through AI analysis
- Simple workflow that takes <30 seconds per food entry
- Users maintain tracking habits for weeks/months

**Experience Qualities**: Effortless, Accurate, Student-focused

## Project Classification & Approach

**Complexity Level**: Light Application (multiple features with basic state management)

**Primary User Activity**: Creating and tracking food intake with both manual search and AI-assisted photo analysis

## Essential Features

### Manual Food Logging
- **What it does**: Search comprehensive food database, specify portions, log to daily tracker
- **Why it matters**: Provides accurate, detailed nutrition tracking for known foods
- **Success criteria**: <5 seconds to find and log common foods

### AI Photo Analysis 
- **What it does**: Upload food photos, automatically identify food items and estimate calories through computer vision
- **Why it matters**: Reduces friction for logging complex meals and unknown foods
- **Success criteria**: 80%+ accuracy in food identification, instant analysis results

### Daily Progress Tracking
- **What it does**: Visual progress bar showing calories consumed vs. daily goal
- **Why it matters**: Immediate feedback on daily nutrition targets
- **Success criteria**: Real-time updates, clear visual progress indication

### Meal Categorization
- **What it does**: Organize food logs by breakfast, lunch, dinner, snacks
- **Why it matters**: Helps users understand eating patterns throughout the day
- **Success criteria**: Easy meal assignment, clear breakdown visualization

### Historical Analytics
- **What it does**: Weekly view of calorie intake trends and goal achievement
- **Why it matters**: Long-term habit formation and pattern recognition
- **Success criteria**: Clear trends visible, motivating progress visualization

## Design Direction

### Visual Tone & Identity
**Emotional Response**: Calm, encouraging, and non-judgmental - nutrition tracking should feel supportive, not stressful

**Design Personality**: Clean and modern with friendly touches - professional enough for health tracking but approachable for daily student use

**Visual Metaphors**: Progress circles, growth patterns, and gentle color gradients that suggest health and vitality without being clinical

**Simplicity Spectrum**: Minimal interface with purposeful details - every element serves the core tracking workflow

### Color Strategy
**Color Scheme Type**: Analogous with accent highlights

**Primary Color**: Calming blue-green (oklch(0.65 0.15 180)) - represents health, growth, and tranquility
**Secondary Colors**: Soft neutral grays for backgrounds and structure
**Accent Color**: Warm orange (oklch(0.70 0.15 40)) - for success states and positive reinforcement
**Color Psychology**: Blue-green builds trust and calm, orange provides encouraging energy without being overwhelming

**Foreground/Background Pairings**:
- Background (white): Dark blue-gray text (oklch(0.25 0.02 180)) - WCAG AAA (7:1+)
- Card backgrounds (light gray): Same dark text - WCAG AAA 
- Primary buttons (blue-green): White text - WCAG AA (4.5:1+)
- Secondary buttons (light gray): Dark text - WCAG AAA
- Accent highlights (orange): Dark text - WCAG AA (4.5:1+)

### Typography System
**Font Pairing Strategy**: Single font family (Inter) with varied weights for hierarchy
**Typographic Hierarchy**: 
- Headers: Inter 600/700 for clear navigation
- Body: Inter 400 for comfortable reading
- UI labels: Inter 500 for form clarity

**Font Personality**: Professional yet friendly - Inter's rounded characteristics feel approachable while maintaining excellent legibility

**Which fonts**: Inter from Google Fonts - optimized for interfaces, excellent readability across sizes
**Legibility Check**: Inter tested extensively for digital interfaces, supports multiple weights and excellent character spacing

### Visual Hierarchy & Layout
**Attention Direction**: Card-based layout guides eye to key daily metrics first, then detailed logs and analytics
**White Space Philosophy**: Generous spacing creates calm, uncluttered feel - important for reducing meal logging anxiety
**Grid System**: CSS Grid with responsive breakpoints, consistent 24px spacing unit
**Responsive Approach**: Mobile-first design with progressive enhancement for desktop
**Content Density**: Balanced - enough information without overwhelming, especially important for quick meal logging

### Animations
**Purposeful Meaning**: Gentle transitions reinforce positive actions (successful food logging, goal achievement)
**Hierarchy of Movement**: Progress bar fills, button confirmations, photo upload states
**Contextual Appropriateness**: Subtle and supportive rather than flashy - health apps should feel stable and trustworthy

### UI Elements & Component Selection
**Component Usage**:
- Cards for meal logs and daily summaries
- Tabs for search vs. photo analysis modes
- Progress components for daily calorie goals
- Dialogs for food editing
- Toast notifications for positive reinforcement

**Component Customization**: 
- Rounded corners (0.5rem radius) for friendly feel
- Gentle shadows for depth without harshness
- Primary buttons with subtle hover states
- Form inputs with clear focus states

**Icon Selection**: Phosphor icons for consistent stroke width and modern feel
**Mobile Adaptation**: Touch-friendly sizing (44px minimum), simplified navigation

### Visual Consistency Framework
**Design System Approach**: Component-based with consistent spacing, typography, and color usage
**Style Guide Elements**: Standardized spacing scale, color tokens, typography scale
**Visual Rhythm**: Consistent card spacing, aligned text baselines, predictable interaction patterns

### Accessibility & Readability
**Contrast Goal**: WCAG AA minimum, AAA preferred for body text
- All interactive elements meet minimum 3:1 contrast
- Body text exceeds 4.5:1 contrast ratio
- Large text and icons meet 3:1 minimum

## Key Features Implementation

### Manual Food Search
- Comprehensive food database with 1000+ common items
- Intelligent search with partial matching
- Common serving size suggestions
- Quick portion adjustment

### AI Photo Analysis
- One-tap photo upload with preview
- Instant food identification using GPT-4 Vision
- Automatic calorie estimation with confidence scoring
- Editable results for accuracy refinement
- Clear AI indicators on logged items

### Progress Tracking
- Real-time daily calorie counter
- Visual progress bar with goal achievement
- Meal breakdown by category
- Recent logs with quick edit/delete options

### Data Management  
- Persistent storage using useKV for all user data
- Profile settings for daily calorie goals
- Weekly analytics and trend visualization
- Export capabilities for data portability

## Edge Cases & Problem Scenarios

**AI Analysis Limitations**: 
- Low confidence scores displayed clearly
- Manual override options always available
- Graceful fallback to manual search

**Complex Meals**: 
- Allow multiple food items per photo
- Support portion adjustment post-analysis
- Clear editing workflow for mixed dishes

**Offline Usage**: 
- Core logging works without internet
- Photo analysis requires connection (clear messaging)
- Data syncs when connection restored

## Implementation Considerations

**Scalability Needs**: 
- Food database can grow to 10,000+ items
- Photo storage handled by base64 encoding
- User data remains client-side for privacy

**Testing Focus**: 
- AI accuracy across food types and lighting
- Mobile photo capture quality
- Form validation and error states

**Critical Questions**: 
- How accurate is AI analysis for portion sizes?
- What's the learning curve for photo-based logging?
- How do we handle dietary restrictions and preferences?

## Reflection

This approach uniquely combines traditional food database search with modern AI capabilities, making calorie tracking accessible to tech-savvy students while maintaining accuracy through manual override options. The focus on visual simplicity and positive reinforcement creates a sustainable daily habit rather than a burdensome chore.

The dual-mode approach (search vs. photo) accommodates different user preferences and meal complexity, while the clean design ensures the app feels supportive rather than judgmental about food choices.