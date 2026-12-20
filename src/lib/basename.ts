/**
 * The site is served both from GitHub Pages (/CV/) and from a domain root.
 * The build uses a relative base, so the router basename is detected at runtime.
 */
export function getBasename(pathname: string): string {
  const match = /^\/CV(?=\/|$)/i.exec(pathname);
  return match ? match[0] : "/";
}
