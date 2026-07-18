import { useEffect } from 'react';

interface PageMeta {
  title: string;
  description: string;
}

function upsertMeta(selector: string, attr: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr.split('=')[0], attr.split('=')[1] ?? '');
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]',     'name=description',       description);
    upsertMeta('meta[property="og:title"]',    'property=og:title',      title);
    upsertMeta('meta[property="og:description"]', 'property=og:description', description);
    upsertMeta('meta[property="og:type"]',     'property=og:type',       'website');
  }, [title, description]);
}
