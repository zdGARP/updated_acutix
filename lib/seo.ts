import fs from 'node:fs';
import path from 'node:path';

export const SITE_URL = 'https://www.acutixsoft.com';

export const PRODUCT_SLUGS = [
  'ferticare',
  'gym-pad',
  'aculabs',
  'motor-consult',
  'box-care',
  'clinic-cms',
  'thaai-seyali',
] as const;

export type ChangeFrequency =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

const EXCLUDED_ROUTES = new Set([
  '/blog',
  '/collaboration',
  '/colloboration',
]);

const EXCLUDED_PREFIXES = [
  '/admin',
  '/login',
  '/signin',
  '/signup',
  '/auth',
  '/dashboard',
  '/private',
  '/api',
];

const ROUTE_META: Record<string, { priority: number; changeFrequency: ChangeFrequency }> = {
  '/': { priority: 1.0, changeFrequency: 'weekly' },
  '/services': { priority: 0.9, changeFrequency: 'weekly' },
  '/products': { priority: 0.9, changeFrequency: 'weekly' },
  '/blogs': { priority: 0.9, changeFrequency: 'weekly' },
  '/collaborations': { priority: 0.8, changeFrequency: 'weekly' },
  '/about': { priority: 0.8, changeFrequency: 'monthly' },
  '/careers': { priority: 0.7, changeFrequency: 'weekly' },
  '/contact': { priority: 0.7, changeFrequency: 'monthly' },
};

const PAGE_FILE_REGEX = /^page\.(tsx|ts|jsx|js)$/;

function isExcludedRoute(routePath: string): boolean {
  if (EXCLUDED_ROUTES.has(routePath)) {
    return true;
  }
  return EXCLUDED_PREFIXES.some(
    (prefix) => routePath === prefix || routePath.startsWith(`${prefix}/`),
  );
}

function toIsoDate(filePath: string): string {
  try {
    return fs.statSync(filePath).mtime.toISOString();
  } catch {
    return new Date().toISOString();
  }
}

function discoverStaticAppRoutes(appDir: string): Array<{ routePath: string; filePath: string }> {
  if (!fs.existsSync(appDir)) {
    return [];
  }

  const discovered: Array<{ routePath: string; filePath: string }> = [];

  function walk(currentDir: string, segments: string[]) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const name = entry.name;
        // Skip private folders (_*), parallel routes (@*), dynamic segments ([*]), and API routes.
        if (
          name.startsWith('_') ||
          name.startsWith('@') ||
          name.startsWith('[') ||
          name === 'api'
        ) {
          continue;
        }
        // Route groups like (marketing) do not contribute to the URL path.
        const nextSegments =
          name.startsWith('(') && name.endsWith(')') ? segments : [...segments, name];
        walk(path.join(currentDir, name), nextSegments);
      } else if (entry.isFile() && PAGE_FILE_REGEX.test(entry.name)) {
        const routePath = segments.length === 0 ? '/' : `/${segments.join('/')}`;
        if (!isExcludedRoute(routePath)) {
          discovered.push({
            routePath,
            filePath: path.join(currentDir, entry.name),
          });
        }
      }
    }
  }

  walk(appDir, []);
  return discovered;
}

export function buildCanonicalUrl(routePath: string): string {
  if (routePath === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export function getSitemapEntries(): SitemapEntry[] {
  const appDir = path.join(process.cwd(), 'app');
  const productDetailFile = path.join(appDir, 'products', '[id]', 'page.tsx');
  const productSectionFile = path.join(process.cwd(), 'components', 'ProductSection.tsx');

  const productLastModified = fs.existsSync(productSectionFile)
    ? toIsoDate(productSectionFile)
    : toIsoDate(productDetailFile);

  const entriesMap = new Map<string, SitemapEntry>();

  for (const { routePath, filePath } of discoverStaticAppRoutes(appDir)) {
    const meta = ROUTE_META[routePath] ?? { priority: 0.7, changeFrequency: 'monthly' as const };
    const url = buildCanonicalUrl(routePath);
    entriesMap.set(url, {
      url,
      lastModified: toIsoDate(filePath),
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
    });
  }

  for (const slug of PRODUCT_SLUGS) {
    const routePath = `/products/${slug}`;
    const url = buildCanonicalUrl(routePath);
    entriesMap.set(url, {
      url,
      lastModified: productLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  const orderedPrefixes = [
    `${SITE_URL}/`,
    `${SITE_URL}/about`,
    `${SITE_URL}/services`,
    `${SITE_URL}/products`,
    `${SITE_URL}/collaborations`,
    `${SITE_URL}/careers`,
    `${SITE_URL}/blogs`,
    `${SITE_URL}/contact`,
  ];

  return Array.from(entriesMap.values()).sort((a, b) => {
    const indexA = orderedPrefixes.indexOf(a.url);
    const indexB = orderedPrefixes.indexOf(b.url);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.url.localeCompare(b.url);
  });
}
