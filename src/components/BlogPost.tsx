import React from 'react';
import { MDXRemote } from 'next-mdx-remote';
import { BlogPostProps } from '../types';
import { formatDate } from '../utils/seo';

const BlogPost: React.FC<BlogPostProps> = ({ title, date, content }) => {
    return (
        <article className="mb-8 p-4 border rounded-lg shadow-md bg-white dark:bg-gray-800">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{title}</h2>
            <time className="text-sm text-gray-500 dark:text-gray-400" dateTime={date}>
                {formatDate(date)}
            </time>
            <div className="mt-4">
                <MDXRemote {...content} />
            </div>
        </article>
    );
};

export default BlogPost;