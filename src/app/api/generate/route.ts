import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generatePortfolioContent } from '../../../utils/portfolioGenerator';

// Define the schema for validating the incoming request data
const PortfolioSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  projects: z.array(z.object({
    title: z.string().min(1, 'Project title is required'),
    description: z.string().optional(),
    link: z.string().url('Invalid URL').optional(),
  })).optional(),
  blogPosts: z.array(z.object({
    title: z.string().min(1, 'Blog post title is required'),
    content: z.string().min(1, 'Blog post content is required'),
  })).optional(),
  experience: z.array(z.object({
    company: z.string().min(1, 'Company name is required'),
    role: z.string().min(1, 'Role is required'),
    duration: z.string().optional(),
  })).optional(),
  skills: z.array(z.string()).optional(),
});

// API route handler for generating portfolio pages
export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validate the incoming data
    const parsedData = PortfolioSchema.parse(data);
    
    // Generate the portfolio content based on the validated data
    const portfolioContent = await generatePortfolioContent(parsedData);
    
    return NextResponse.json({ success: true, content: portfolioContent });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}