# Portfolio Builder

## Overview

The Portfolio Builder is a modern, customizable application built with Next.js 14+ and TypeScript, designed to help users create and manage their personal portfolios effortlessly. This project leverages Tailwind CSS for styling, MDX for dynamic content handling, and supports one-click portfolio generation from simple YAML/JSON/Markdown configurations.

## Features

- **One-click Portfolio Generation**: Easily generate your portfolio with a single click.
- **Dynamic Content**: Supports projects, blog posts, experience, skills, and contact information using Markdown and YAML configurations.
- **Theme Customization**: Switch between light and dark themes, with customizable color palettes.
- **SEO-Friendly**: Automatically generates Open Graph meta tags for better visibility.
- **Deploy-Ready**: Designed for easy deployment on Vercel or containerized hosting with Docker.
- **Testing**: Includes unit tests with Vitest and end-to-end tests with Playwright to ensure reliability.
- **Open Source**: Licensed under MIT, encouraging community contributions and extensions.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- Yarn or npm
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/portfolio-builder.git
   cd portfolio-builder
   ```

2. Install dependencies:

   ```
   npm install
   ```

   or

   ```
   yarn install
   ```

### Running the Development Server

To start the development server, run:

```
npm run dev
```

or

```
yarn dev
```

Visit `http://localhost:3000` in your browser to view the application.

### Building for Production

To build the application for production, run:

```
npm run build
```

or

```
yarn build
```

### Running Tests

To run unit tests, use:

```
npm run test
```

or

```
yarn test
```

For end-to-end tests, run:

```
npm run e2e
```

or

```
yarn e2e
```

### Docker Deployment

To build and run the application in a Docker container, use the provided Dockerfile:

```
docker build -t portfolio-builder .
docker run -p 3000:3000 portfolio-builder
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Next.js for the framework
- Tailwind CSS for styling
- MDX for dynamic content rendering
- Vercel for deployment solutions

Feel free to reach out with any questions or suggestions!