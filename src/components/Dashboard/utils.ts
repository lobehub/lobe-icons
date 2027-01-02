/**
 * Matches `@lobehub/docs-kit`'s `kebabRouteSegment` so internal `/components/<slug>`
 * links align with generated docs routes (including digit-mixed ids like `N8n` -> `n8n` and `V0` -> `v0`).
 */
export const docsKebabCase = (string: string) =>
  string
    .replaceAll(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replaceAll(/([\da-z])([A-Z])/g, '$1-$2')
    .replaceAll(/['’]/g, '')
    .replaceAll(/[^\da-z]+/gi, '-')
    .replaceAll(/^-|-$/g, '')
    .toLowerCase();

/**
 * Builds the `lobehub.com/icons/<slug>` detail URL.
 * `lobehub.com` resolves icon detail routes by `toc.id.toLowerCase()` without hyphens,
 * whereas kebab-case slugs (e.g. `claude-code`, `lobe-hub`) return 404.
 */
export const getMainSiteIconUrl = (id: string) => `https://lobehub.com/icons/${id.toLowerCase()}`;
