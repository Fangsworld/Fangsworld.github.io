export function isExternalWebsite(href: string): boolean {
  if (!/^(https?:)?\/\//i.test(href)) return false;
  try {
    const url = new URL(href, 'https://www.yuwenpingye.com');
    return !['www.yuwenpingye.com', 'yuwenpingye.com'].includes(url.hostname);
  } catch {
    return false;
  }
}
