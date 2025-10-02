import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          {/* SEO Meta Tags */}
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content="A customizable portfolio builder" />
          <meta property="og:title" content="Portfolio Builder" />
          <meta property="og:description" content="Create your own portfolio easily." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://your-portfolio-url.com" />
          <meta property="og:image" content="/path-to-your-image.jpg" />
          
          {/* Link to Tailwind CSS */}
          <link href="/path-to-your-tailwind.css" rel="stylesheet" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;