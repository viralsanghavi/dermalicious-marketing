import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { routes } from '../routes';

function setMeta(title, description) {
  document.title = title.startsWith('Dermalicious') ? title : `${title} | Dermalicious`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && description) meta.setAttribute('content', description);
}

export function usePageMeta(title, description) {
  useEffect(() => setMeta(title, description), [title, description]);
}

// Layout calls this once: known routes get their title and description from src/routes.js; unknown paths set their own.
export function useRouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const r = routes.find((x) => x.path === pathname);
    if (r) setMeta(r.title, r.description);
  }, [pathname]);
}
