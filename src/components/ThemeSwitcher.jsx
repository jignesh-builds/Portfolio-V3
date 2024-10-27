import { atom, useAtom } from 'jotai';

export const themeAtom = atom('dark'); // Initial theme is 'dark'

const ThemeSwitcher = () => {
  const [theme, setTheme] = useAtom(themeAtom);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
    // Optional: Apply theme to document root for global styles
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(theme === 'dark' ? 'light' : 'dark');
    localStorage.setItem('theme', theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button onClick={toggleTheme} aria-label="Toggle Dark Mode">
      {/* Replace with your preferred icons */}
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeSwitcher;
