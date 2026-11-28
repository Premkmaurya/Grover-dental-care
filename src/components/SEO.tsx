import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const siteOrigin = 'https://grover-dental-care.vercel.app';

interface SEOProps {
  title: string;
  description: string;
  ogImage?: string;
  schemas?: object[];
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  ogImage,
  schemas = []
}) => {
  const location = useLocation();
  const canonicalUrl = new URL(location.pathname, siteOrigin).href;
  const socialImage = ogImage ? new URL(ogImage, siteOrigin).href : undefined;

  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const updateOrCreateMeta = (attribute: 'property' | 'name', key: string, value: string) => {
      let meta = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', value);
    };

    for (const [key, value] of Object.entries({
      'og:title': title,
      'og:description': description,
      'og:url': canonicalUrl,
      'twitter:title': title,
      'twitter:description': description,
      'twitter:url': canonicalUrl,
    })) {
      updateOrCreateMeta(key.startsWith('og:') ? 'property' : 'name', key, value);
    }

    if (socialImage) {
      updateOrCreateMeta('property', 'og:image', socialImage);
      updateOrCreateMeta('name', 'twitter:image', socialImage);
    }

    const existingScripts = document.querySelectorAll('script[type="application/ld+json"].dynamic-schema');
    existingScripts.forEach(script => script.remove());

    schemas.forEach(schema => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.className = 'dynamic-schema';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

  }, [title, description, canonicalUrl, socialImage, schemas]);

  return null;
};
export default SEO;
