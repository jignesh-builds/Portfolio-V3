import { useAtom } from 'jotai';
import { themeStateAtom } from '../lib/atoms';
// import { useRef, useState } from 'react';
import './themeSwitcher.css'

const ThemeSwitcher = () => {
  const [theme, setTheme] = useAtom(themeStateAtom);
  // const buttonRef = useRef(null);
  // const [isChecked, setIsChecked] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(newTheme);
    localStorage.setItem('theme', newTheme);

    // Simple rolling animation using CSS classes
    // buttonRef.current.classList.toggle('rolling');
    setTimeout(() => {
      // buttonRef.current.classList.remove('rolling');
    }, 1000); // Remove rolling class after 1 second
  };

  return (
    <label className="relative inline-block w-20 h-10 cursor-pointer">
      <input
        type="checkbox"
        // className="hidden"
        checked={theme === 'dark'}
        // onChange={() => setIsChecked(!isChecked)}
        onChange={toggleTheme}
      />
    </label>
  );
};

export default ThemeSwitcher;