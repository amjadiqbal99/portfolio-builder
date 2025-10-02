import React from 'react';
import { useEffect, useState } from 'react';
import BlogPost from '../components/BlogPost';
import { fetchBlogPosts } from '../utils/markdownToReact';

const Blog: React.FC = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const loadPosts = async () => {
            const blogPosts = await fetchBlogPosts();
            setPosts(blogPosts);
        };

        loadPosts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Blog</h1>
            <div className="space-y-6">
                {posts.length > 0 ? (
                    posts.map((post) => (
                        <BlogPost key={post.id} post={post} />
                    ))
                ) : (
                    <p>No blog posts available.</p>
                )}
            </div>
        </div>
    );
};

export default Blog;