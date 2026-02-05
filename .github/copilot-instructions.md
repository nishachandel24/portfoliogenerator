# Copilot Instructions for Portfolio Generator

## Project Overview

**Portfolio Generator** is a React-based web application (built with Vite, React 19, vanilla CSS) that enables users to create, customize, and export a professional portfolio website without coding. The app features real-time preview, mock AI content enhancement, and dark/light theme support.

## Architecture & Data Flow

### Core State Management (App.jsx)
All state is centralized in `App.jsx` using `useState`:
- **portfolioData**: User-entered information (name, role, bio, skills, projects, education, contact, social)
- **isDarkMode**: Theme toggle state

Data flows uni-directionally: Form inputs → state change → Preview update (real-time).

### Component Hierarchy
```
App (state owner)
├── Form (user input form)
├── Preview (live portfolio preview)
│   └── ProjectCard (renders individual projects)
└── ThemeToggle (theme state control)
```

### Data Shape
```javascript
portfolioData = {
  name: string,
  role: string,
  bio: string,
  skills: string[],
  projects: [{ id, title, description, techStack, link }, ...],
  education: [{ id, school, degree, field, year }, ...],
  contact: { email, phone, location },
  social: { github, linkedin }
}
```

## Component Patterns & Conventions

### Form.jsx Pattern
- Uses controlled components with `useState` for form state
- Each field type has dedicated handlers: `handleInputChange`, `handleContactChange`, `handleSocialChange`
- Dynamic arrays (projects, education) use `.map()` with unique IDs (`Date.now()`) for keys
- Add/remove buttons modify parent state via `onChange` callback
- AI enhancement buttons directly call `aiEnhancer.js` functions and update state

### Preview.jsx Pattern
- Renders conditionally: sections only render if they have content (`{data.skills.length > 0 && ...}`)
- Uses `ProjectCard` child component for project rendering
- Includes two export functions:
  - `exportAsHTML()`: Creates blob, downloads standalone HTML with inline styles
  - `exportAsComponent()`: Creates blob, downloads React component with embedded data
- Helper: `escapeHTML()` prevents XSS in HTML export

### Styling Patterns
- **Single CSS file** (`src/styles/App.css`): All styles for entire app
- **CSS Variables** for theming: `--primary-color`, `--text-dark`, etc.
- **Dark mode**: `.app-container.dark-mode` and nested selectors toggle colors
- **Responsive breakpoints**: 1024px (2-col to 1-col), 768px (tablet), 480px (mobile)
- **Grid/Flex layouts**: Skills use grid, contact uses flex
- **Hover effects**: All interactive elements have `:hover` states with transforms

## Critical Workflows

### Running the App
```bash
npm install          # Install dependencies once
npm run dev         # Start dev server (HMR enabled, http://localhost:5173)
npm run build       # Production build to dist/
```

### Adding a New Portfolio Field
1. Add to `portfolioData` initial state in App.jsx
2. Add form input in Form.jsx with handler
3. Render in Preview.jsx (usually in a new section)
4. Update `exportAsHTML()` to include field in template
5. Update data shape in component comments

### Modifying Styles
- Edit `src/styles/App.css` directly (no build step needed with HMR)
- Follow existing class naming: `.component-name-element` (e.g., `.project-card`)
- Always test both light and dark modes
- Test mobile responsiveness (DevTools: 480px, 768px, 1024px breakpoints)

### AI Enhancement Logic
Located in `src/utils/aiEnhancer.js`:
- **enhanceBio()**: Replaces weak verbs, adds professional intro
- **enhanceProjectDescription()**: Applies similar replacements + project-specific phrases
- Both are "mock" AI (string replacement + formatting)—easily swappable for real API later

## Integration Points & Dependencies

### External Libraries
- **React 19**: Functional components, hooks (useState, useEffect)
- **Vite 7**: HMR development, fast builds
- **No external UI frameworks**: All styling is vanilla CSS

### Data Persistence
Currently **no persistence**—data resets on page reload. To add:
1. Use `useEffect` hook in App.jsx to save/restore from localStorage
2. Example: `useEffect(() => { localStorage.setItem('portfolio', JSON.stringify(portfolioData)); }, [portfolioData])`

### Export Feature (Browser APIs)
- Uses `Blob` API to create downloadable files
- `URL.createObjectURL()` for blob→download link
- Works in all modern browsers

## File & Naming Conventions

- **Components**: PascalCase files (`Form.jsx`, `Preview.jsx`), export default
- **Utilities**: camelCase files (`aiEnhancer.js`), named exports
- **CSS Classes**: kebab-case (`.form-container`, `.project-card`)
- **IDs for Lists**: `Date.now()` for simplicity (OK for this scale)
- **Form Handlers**: `handle[FieldType]Change` (e.g., `handleInputChange`, `handleProjectChange`)

## Common Gotchas & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Form not updating preview | onChange not called in Form | Ensure `onChange(updated)` after state change in Form |
| Styles not applying | CSS class typo or specificity | Check `.app-container.dark-mode` hierarchy; use DevTools |
| Export downloads but won't open | HTML/JS syntax error in blob | Test `exportAsHTML()` output in browser console |
| Images not showing | No image assets added | Portfolios currently use emoji & text only |
| Mobile layout broken | Breakpoint missed | Test at 480px, 768px, 1024px in DevTools |

## Development Priorities

1. **User experience first**: Real-time preview is the core feature—ensure Form↔Preview sync is seamless
2. **Accessibility**: Add `aria-labels`, ensure keyboard navigation (form inputs are already keyboard-accessible)
3. **Performance**: Current bundle (~61KB gzipped) is good; avoid unnecessary re-renders by memoizing if needed
4. **Testability**: No tests currently—consider adding Jest + React Testing Library if extending

## Future Enhancement Points

- **Real AI**: Replace `aiEnhancer.js` with OpenAI API calls
- **Templates**: Multiple portfolio layouts/themes
- **Persistence**: localStorage or backend save
- **PDF export**: In addition to HTML/React export
- **Drag-and-drop**: Reorder projects/education sections
- **Form validation**: Input constraints, error messages

## Quick Reference

| Task | Where | How |
|------|-------|-----|
| Add a new input field | Form.jsx | Add to form state, create handler, add fieldset |
| Change colors | src/styles/App.css | Modify CSS variables at top (`:root`) |
| Modify preview layout | Preview.jsx | Edit grid/flex in component or CSS |
| Add AI enhancement | aiEnhancer.js | Add new function with string replacements |
| Deploy | npm run build + dist/ | Output is static HTML/JS ready for CDN |

---

**Last Updated**: February 2, 2026 | **React Version**: 19.2.0 | **Vite Version**: 7.3.1
