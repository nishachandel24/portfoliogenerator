import { useState } from 'react';
import Form from './components/Form';
import Preview from './components/Preview';
import ThemeToggle from './components/ThemeToggle';
import './styles/App.css';

export default function App() {
  // State for theme
  const [isDarkMode, setIsDarkMode] = useState(false);

  // State for portfolio data
  const [portfolioData, setPortfolioData] = useState({
    name: '',
    role: '',
    bio: '',
    skills: [],
    projects: [],
    education: [],
    contact: {
      email: '',
      phone: '',
      location: '',
    },
    social: {
      github: '',
      linkedin: '',
    },
  });

  // Handle form changes
  const handleFormChange = (updatedData) => {
    setPortfolioData(updatedData);
  };

  // Handle theme toggle
  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header with theme toggle */}
      <header className="app-header">
        <h1>Portfolio Generator</h1>
        <ThemeToggle isDarkMode={isDarkMode} onToggle={handleThemeToggle} />
      </header>

      <main className="app-main">
        {/* Preview section */}
        <section className="preview-section">
          <Preview data={portfolioData} isDarkMode={isDarkMode} />
        </section>

        {/* Form section */}
        <section className="form-section">
          <Form data={portfolioData} onChange={handleFormChange} />
        </section>
      </main>
    </div>
  );
}