/**
 * Resolves a static asset path from `public/` against Vite's configured `BASE_URL`
 * so images load properly both at root (`/`) and on subpath deployments such as
 * GitHub Pages (`/Jejak-Bintang-Empat/`).
 */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
