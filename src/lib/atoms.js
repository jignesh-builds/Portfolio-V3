import { atom } from "jotai";

const isDayTime = () => {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18;
};

// Writable atom to store the theme
export const themeStateAtom = atom(localStorage.getItem('theme') || (isDayTime() ? 'light' : 'dark'));

// Derived atom to read the theme
export const themeAtom = atom((get) => get(themeStateAtom));
