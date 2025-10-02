// src/utils/seo.ts

import { NextSeo } from 'next-seo';

interface SEOProps {
  title: string;
  description: string;
  url: string;
  image?: string;
}

/**
 * Generates SEO-friendly meta tags for the portfolio pages.
 * 
 * @param {SEOProps} seoProps - The SEO properties for the page.
 * @returns {JSX.Element} - The NextSeo component with the provided SEO properties.
 */
export const generateSEO = ({ title, description, url, image }: SEOProps) => {
  return (
    <NextSeo
      title={title}
      description={description}
      canonical={url}
      openGraph={{
        url,
        title,
        description,
        images: image ? [{ url: image }] : [],
        site_name: 'Your Portfolio Name',
      }}
      twitter={{
        handle: '@yourtwitterhandle',
        site: '@yoursite',
        cardType: 'summary_large_image',
      }}
    />
  );
};