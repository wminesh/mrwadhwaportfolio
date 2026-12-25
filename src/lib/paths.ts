const RAW_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const BASE_PATH = RAW_BASE_PATH.endsWith("/")
  ? RAW_BASE_PATH.slice(0, -1)
  : RAW_BASE_PATH;

/**
 * Prefixes root-relative static asset URLs with NEXT_PUBLIC_BASE_PATH
 * (required for GitHub Pages static exports).
 */
export function withBasePath(src: string): string {
  if (!src.startsWith("/")) return src;
  if (!BASE_PATH) return src;
  if (src === BASE_PATH || src.startsWith(`${BASE_PATH}/`)) return src;
  return `${BASE_PATH}${src}`;
}

/**
 * Strips NEXT_PUBLIC_BASE_PATH from a browser pathname so app route matching
 * and `router.push` receive clean internal paths without double-prefixing.
 */
export function stripBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return "/";
  if (pathname.startsWith(`${BASE_PATH}/`)) {
    return pathname.slice(BASE_PATH.length) || "/";
  }
  return pathname;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
