import { render } from '@testing-library/react';
import markdownToReact from '../src/utils/markdownToReact';

describe('markdownToReact', () => {
    it('renders simple markdown correctly', () => {
        const markdown = '# Hello World';
        const { getByText } = render(markdownToReact(markdown));
        expect(getByText('Hello World')).toBeInTheDocument();
    });

    it('renders markdown with multiple elements', () => {
        const markdown = `
            # Title
            ## Subtitle
            This is a paragraph with **bold** text and *italic* text.
            - List item 1
            - List item 2
        `;
        const { getByText } = render(markdownToReact(markdown));
        expect(getByText('Title')).toBeInTheDocument();
        expect(getByText('Subtitle')).toBeInTheDocument();
        expect(getByText('This is a paragraph with bold text and italic text.')).toBeInTheDocument();
        expect(getByText('List item 1')).toBeInTheDocument();
        expect(getByText('List item 2')).toBeInTheDocument();
    });

    it('handles empty markdown', () => {
        const markdown = '';
        const { container } = render(markdownToReact(markdown));
        expect(container).toBeEmptyDOMElement();
    });

    it('renders code blocks correctly', () => {
        const markdown = `
            \`\`\`javascript
            console.log('Hello, world!');
            \`\`\`
        `;
        const { getByText } = render(markdownToReact(markdown));
        expect(getByText('console.log(\'Hello, world!\');')).toBeInTheDocument();
    });
});