import { useEffect } from 'react';

export default function usePageMeta(title, description, { noIndex = false } = {}) {
  useEffect(() => {
    document.title = `${title} | Unbox Korea`;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.append(descriptionTag);
    }
    descriptionTag.content = description;

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.append(canonicalTag);
    }
    canonicalTag.href = `${window.location.origin}${window.location.pathname}`;

    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.name = 'robots';
      document.head.append(robotsTag);
    }
    robotsTag.content = noIndex ? 'noindex, follow' : 'index, follow';
  }, [title, description, noIndex]);
}

