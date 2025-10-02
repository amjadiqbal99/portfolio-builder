import React from 'react';
import { useTheme } from '../hooks/useTheme';
import Navbar from '../components/Navbar';
import ThemeSwitcher from '../components/ThemeSwitcher';
import BlogPost from '../components/BlogPost';
import ProjectCard from '../components/ProjectCard';
import ExperienceCard from '../components/ExperienceCard';
import { getPortfolioData } from '../utils/markdownToReact'; // Assuming this function fetches data from the YAML/Markdown config

const Home: React.FC = () => {
    const { theme } = useTheme();
    const portfolioData = getPortfolioData(); // Fetch portfolio data

    return (
        <div className={`min-h-screen bg-${theme.background} text-${theme.text}`}>
            <Navbar />
            <ThemeSwitcher />
            <header className="text-center py-10">
                <h1 className="text-4xl font-bold">Welcome to My Portfolio</h1>
                <p className="mt-4 text-lg">Showcasing my projects, experiences, and skills.</p>
            </header>
            <main className="px-4">
                <section className="my-10">
                    <h2 className="text-2xl font-semibold">Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {portfolioData.projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </section>
                <section className="my-10">
                    <h2 className="text-2xl font-semibold">Blog Posts</h2>
                    <div className="space-y-4">
                        {portfolioData.blogPosts.map((post) => (
                            <BlogPost key={post.id} post={post} />
                        ))}
                    </div>
                </section>
                <section className="my-10">
                    <h2 className="text-2xl font-semibold">Experience</h2>
                    <div className="space-y-4">
                        {portfolioData.experience.map((exp) => (
                            <ExperienceCard key={exp.id} experience={exp} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;