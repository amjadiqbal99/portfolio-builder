import React from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { useProjects } from '../hooks/useProjects';
import { Project } from '../types';

const Projects: React.FC = () => {
    // Fetch the projects data using a custom hook
    const { projects, isLoading, error } = useProjects();

    if (isLoading) {
        return <div>Loading projects...</div>;
    }

    if (error) {
        return <div>Error loading projects: {error.message}</div>;
    }

    return (
        <section className="py-10">
            <h2 className="text-3xl font-bold text-center mb-6">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project: Project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;