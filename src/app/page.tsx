import React from 'react';
import { Home } from '../views/Home';
import { Projects } from '../views/Projects';
import { Blog } from '../views/Blog';
import { Experience } from '../views/Experience';
import { Contact } from '../views/Contact';

const Page: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Home />
      <Projects />
      <Blog />
      <Experience />
      <Contact />
    </main>
  );
};

export default Page;