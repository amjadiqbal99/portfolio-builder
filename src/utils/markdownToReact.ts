Here are the contents for the file `/portfolio-builder/portfolio-builder/src/utils/markdownToReact.ts`:

import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { useEffect, useState } from 'react';
import { serialize } from 'next-mdx-remote/serialize';

// Define a type for the props
interface MarkdownToReactProps {
  markdown: string;
}

// Utility function to convert Markdown to React components
const MarkdownToReact: React.FC<MarkdownToReactProps> = ({ markdown }) => {
  const [mdxSource, setMdxSource] = useState<MDXRemoteSerializeResult | null>(null);

  useEffect(() => {
    const convertMarkdown = async () => {
      const serialized = await serialize(markdown);
      setMdxSource(serialized);
    };

    convertMarkdown();
  }, [markdown]);

  if (!mdxSource) {
    return <div>Loading...</div>; // Loading state while converting
  }

  return <MDXRemote {...mdxSource} />; // Render the converted Markdown
};

export default MarkdownToReact;