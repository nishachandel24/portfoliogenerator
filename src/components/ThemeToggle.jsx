export default function ThemeToggle({ isDarkMode, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle} title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}>
      {isDarkMode ? '☀️' : '🌙'}
    </button>
  );
}
