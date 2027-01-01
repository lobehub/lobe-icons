import { describe, expect, it } from 'vitest';

import { docsKebabCase, getMainSiteIconUrl } from '@/components/Dashboard/utils';
import toc from '@/toc.json';

describe('icon cross-site URLs', () => {
  it.each([
    ['Claude', 'https://lobehub.com/icons/claude'],
    ['ClaudeCode', 'https://lobehub.com/icons/claudecode'],
    ['LobeHub', 'https://lobehub.com/icons/lobehub'],
    ['AdobeFirefly', 'https://lobehub.com/icons/adobefirefly'],
    ['AiHubMix', 'https://lobehub.com/icons/aihubmix'],
    ['N8n', 'https://lobehub.com/icons/n8n'],
    ['V0', 'https://lobehub.com/icons/v0'],
  ])('builds non-hyphenated lobehub.com icon URL for %s', (id, expected) => {
    expect(getMainSiteIconUrl(id)).toBe(expected);
  });

  it.each([
    ['Claude', 'claude'],
    ['ClaudeCode', 'claude-code'],
    ['LobeHub', 'lobe-hub'],
    ['AdobeFirefly', 'adobe-firefly'],
    ['AiHubMix', 'ai-hub-mix'],
    ['OpenAI', 'open-ai'],
    ['N8n', 'n8n'],
    ['V0', 'v0'],
  ])('derives docs-kit component slug for %s', (id, expected) => {
    expect(docsKebabCase(id)).toBe(expected);
  });

  it('keeps every toc.json docsUrl aligned with docsKebabCase(id)', () => {
    const mismatches = toc.filter((item) => item.docsUrl !== docsKebabCase(item.id));
    expect(mismatches).toEqual([]);
  });
});
