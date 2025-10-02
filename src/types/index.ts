// src/types/index.ts

// This file exports TypeScript types and interfaces used throughout the application,
// ensuring type safety and better development experience.

export interface PortfolioConfig {
    projects: Project[];
    blogPosts: BlogPost[];
    experience: Experience[];
    skills: string[];
    contact: ContactInfo;
}

export interface Project {
    title: string;
    description: string;
    link: string;
    imageUrl?: string;
}

export interface BlogPost {
    title: string;
    date: string;
    content: string; // Markdown content
}

export interface Experience {
    jobTitle: string;
    company: string;
    startDate: string;
    endDate?: string; // Optional for current positions
    description: string;
}

export interface ContactInfo {
    name: string;
    email: string;
    message: string;
}

export interface Theme {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
    };
    font: string;
}