// src/hooks/useTheme.ts

import { useEffect, useState } from 'react';

// Define the available themes
type Theme = 'light' | 'dark';

// Custom hook for managing theme state
const useTheme = () => {
  // State to hold the current theme
  const [theme, setTheme] = useState<Theme>('light');

  // Effect to apply the theme to the document body
  useEffect(() => {
    document.body.className = theme; // Apply the theme class to the body
  }, [theme]);

  // Function to toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
};

export default useTheme;