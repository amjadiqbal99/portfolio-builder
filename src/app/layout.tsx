import React from 'react';
import { Navbar } from '../components/Navbar';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import '../styles/globals.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <header className="flex justify-between items-center p-4 shadow-md">
                <Navbar />
                <ThemeSwitcher />
            </header>
            <main className="p-4">
                {children}
            </main>
            <footer className="p-4 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                    © {new Date().getFullYear()} Your Portfolio. All rights reserved.
                </p>
            </footer>
        </div>
    );
};

export default Layout;