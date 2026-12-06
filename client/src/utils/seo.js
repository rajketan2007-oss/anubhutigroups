import { COMPANY_PROFILE } from '../data/company';

/**
 * Updates document.title and meta/Open Graph description tags dynamically per route.
 */
export function setPageSEO({ title, description, path = '/' }) {
  if (typeof document === 'undefined') return;
  if (title) document.title = title;

  const setMeta = (selector, attr, value) => {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', `${COMPANY_PROFILE.websiteUrl}${path}`);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
}
