/**
 * Resolves a public/ asset path against Vite's configured `base` URL
 * so images work both locally and under a GitHub Pages repository subpath.
 */
export function assetUrl(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${import.meta.env.BASE_URL}${normalized}`
}
