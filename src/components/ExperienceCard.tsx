import React from 'react';

// Define the props for the ExperienceCard component
interface ExperienceCardProps {
    title: string;
    company: string;
    date: string;
    description: string;
    skills: string[];
}

// ExperienceCard component to display individual experience entries
const ExperienceCard: React.FC<ExperienceCardProps> = ({ title, company, date, description, skills }) => {
    return (
        <div className="p-4 border rounded-lg shadow-md bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <h4 className="text-md font-medium text-gray-700 dark:text-gray-300">{company}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{date}</p>
            <p className="mt-2 text-gray-800 dark:text-gray-200">{description}</p>
            <div className="mt-2">
                <h5 className="font-semibold text-gray-900 dark:text-gray-100">Skills:</h5>
                <ul className="list-disc list-inside">
                    {skills.map((skill, index) => (
                        <li key={index} className="text-gray-700 dark:text-gray-300">{skill}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ExperienceCard;