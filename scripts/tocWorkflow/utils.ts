/**
 * Matches `@lobehub/docs-kit`'s `kebabRouteSegment` so `toc.json` `docsUrl`
 * entries resolve to valid `icons.lobehub.com/components/<slug>` routes
 * (e.g. `N8n` -> `n8n`, `V0` -> `v0`).
 */
export const docsKebabCase = (string: string) =>
  string
    .replaceAll(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replaceAll(/([\da-z])([A-Z])/g, '$1-$2')
    .replaceAll(/['’]/g, '')
    .replaceAll(/[^\da-z]+/gi, '-')
    .replaceAll(/^-|-$/g, '')
    .toLowerCase();
