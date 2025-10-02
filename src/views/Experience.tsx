import React from 'react';
import { ExperienceCard } from '../components/ExperienceCard';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { ExperienceType } from '../types';

const Experience: React.FC = () => {
    // Fetching portfolio data, including experience entries
    const { experience } = usePortfolioData();

    return (
        <section className="py-10">
            <h2 className="text-3xl font-bold text-center mb-6">Experience</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {experience.map((exp: ExperienceType) => (
                    <ExperienceCard key={exp.id} experience={exp} />
                ))}
            </div>
        </section>
    );
};

export default Experience;