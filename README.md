# Portfolio Generator

An AI-powered portfolio generator web application built with React and JavaScript. Create a stunning, responsive portfolio website without writing any code!

## Features

✨ **Key Features:**
- **User Input Form** - Enter your information (name, role, bio, skills, projects, education, contact)
- **AI Content Enhancement** - Mock AI logic to enhance bios and project descriptions
- **Live Preview** - See your portfolio update in real-time as you type
- **Theme Support** - Toggle between light and dark modes
- **Responsive Design** - Beautiful layouts that work on all devices
- **Export Options** - Download your portfolio as HTML or get a React component template

## Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## How to Use

1. **Fill in Your Information**
   - Enter your name, role, and bio
   - Add your skills (comma-separated)
   - Add projects with descriptions and tech stack
   - Add your education details
   - Provide contact information and social links

2. **Enhance Your Content**
   - Click the "✨ Enhance Bio" button to improve your bio with professional language
   - Click "✨ Enhance Description" on individual projects to make them sound more professional

3. **Preview Your Portfolio**
   - The live preview on the right updates instantly as you type
   - Try the theme toggle button to switch between light and dark modes

4. **Export Your Portfolio**
   - **Export as HTML** - Download a standalone HTML file of your portfolio
   - **Export as React Component** - Get a copyable React component

## Project Structure

```
portfoliomaker/
├── src/
│   ├── components/
│   │   ├── Form.jsx              # Form component for user input
│   │   ├── Preview.jsx           # Live preview component
│   │   ├── ProjectCard.jsx       # Project card display
│   │   └── ThemeToggle.jsx       # Theme switcher
│   ├── utils/
│   │   └── aiEnhancer.js         # Mock AI content enhancement
│   ├── styles/
│   │   └── App.css               # All styles
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js               # Vite configuration
└── README.md                     # This file
```

## Component Overview

### App.jsx
Main component managing the application state and layout. Uses React hooks (`useState`) to manage:
- Portfolio data (name, role, bio, skills, projects, education, contact, social)
- Theme state (light/dark mode)

### Form.jsx
Handles all user input with dynamic field management:
- Basic information (name, role, bio)
- Skills input with AI enhancement
- Dynamic project management (add/remove projects)
- Dynamic education management (add/remove education)
- Contact information
- Social links

### Preview.jsx
Displays a live preview of the portfolio:
- Hero section with name and role
- About section
- Skills grid
- Projects grid with cards
- Education timeline
- Contact section
- Export buttons (HTML and React component)

### ProjectCard.jsx
Renders individual project cards with:
- Project title and link
- Description
- Tech stack tags

### ThemeToggle.jsx
Simple button to switch between light and dark themes.

### aiEnhancer.js
Mock AI functions to enhance content:
- `enhanceBio()` - Makes bios more professional
- `enhanceProjectDescription()` - Improves project descriptions
- `generateSkillsSummary()` - Creates a summary from skills
- `analyzeTextQuality()` - Provides text improvement suggestions
- `generateBulletPoints()` - Converts text to bullet points

## Styling

The app uses vanilla CSS with:
- CSS custom properties for theming
- CSS Grid and Flexbox for layouts
- Smooth transitions and animations
- Fully responsive design (mobile, tablet, desktop)
- Dark mode support with automatic color adjustments

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling
- **React Hooks** - State management

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
