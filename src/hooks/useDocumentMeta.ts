import {useEffect} from 'react';

interface DocumentMetaOptions {
  title: string;
  description: string;
}

export function useDocumentMeta({title, description}: DocumentMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes('AVENIQ DIGITAL')
      ? title
      : `${title} — AVENIQ DIGITAL`;
    document.title = fullTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description]);
}
