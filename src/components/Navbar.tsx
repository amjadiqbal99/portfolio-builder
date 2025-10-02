import React from 'react';
import Link from 'next/link';
import { useTheme } from '../hooks/useTheme';

const Navbar: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className={`flex justify-between items-center p-4 bg-${theme}-background text-${theme}-text`}>
            <div className="text-lg font-bold">
                <Link href="/">Portfolio Builder</Link>
            </div>
            <div className="flex space-x-4">
                <Link href="/projects">Projects</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/experience">Experience</Link>
                <Link href="/contact">Contact</Link>
            </div>
            <button onClick={toggleTheme} className="p-2 rounded bg-gray-200 dark:bg-gray-700">
                Toggle Theme
            </button>
        </nav>
    );
};

export default Navbar;