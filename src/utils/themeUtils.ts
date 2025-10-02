// src/utils/themeUtils.ts

import { useEffect } from 'react';

// Define a type for theme settings
export type ThemeSettings = {
  light: {
    background: string;
    color: string;
  };
  dark: {
    background: string;
    color: string;
  };
};

// Default theme settings
const defaultTheme: ThemeSettings = {
  light: {
    background: '#ffffff',
    color: '#000000',
  },
  dark: {
    background: '#000000',
    color: '#ffffff',
  },
};

// Function to apply the selected theme to the document
export const applyTheme = (theme: 'light' | 'dark') => {
  const themeSettings = defaultTheme[theme];
  document.body.style.backgroundColor = themeSettings.background;
  document.body.style.color = themeSettings.color;
};

// Custom hook to manage theme switching
export const useTheme = (initialTheme: 'light' | 'dark') => {
  useEffect(() => {
    applyTheme(initialTheme);
  }, [initialTheme]);
};

// Function to toggle between light and dark themes
export const toggleTheme = (currentTheme: 'light' | 'dark'): 'light' | 'dark' => {
  return currentTheme === 'light' ? 'dark' : 'light';
};