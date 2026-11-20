export function homeAnchor(href: string): string {
  return href.startsWith('#') ? `/${href}` : href;
}
