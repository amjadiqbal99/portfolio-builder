import React from 'react';
import { useTheme } from '../hooks/useTheme';

const ThemeSwitcher: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="flex items-center">
            <span className="mr-2">{theme === 'dark' ? '🌙' : '☀️'}</span>
            <button
                onClick={toggleTheme}
                className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 transition-colors duration-300"
            >
                Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
        </div>
    );
};

export default ThemeSwitcher;