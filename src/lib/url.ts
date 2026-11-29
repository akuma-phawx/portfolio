/** Prefix an internal path with the site's base (e.g. "/portfolio"). */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path.startsWith('#')) return `${base}/${path}`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
