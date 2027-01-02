import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import AgentIcon from '../src/features/AgentIcon';

describe('AgentIcon brand resolution', () => {
  it.each([
    'antigravity',
    'antigravity-cli',
    'agy',
    'AGY',
    'agy-1.6.7',
    'agy 1.6.7',
    'agy-cli',
    'agy_cli',
    'agy@1.6.7',
    'google/agy',
  ])('uses Antigravity for %s', (agent) => {
    const markup = renderToStaticMarkup(<AgentIcon agent={agent} type={'mono'} />);

    expect(markup).toContain('<title>Antigravity</title>');
  });

  it.each(['stagy', 'magyar', 'shaggy', 'pagy-agent', 'agyx'])(
    'does not use Antigravity for unrelated agent %s',
    (agent) => {
      const markup = renderToStaticMarkup(<AgentIcon agent={agent} type={'mono'} />);

      expect(markup).not.toContain('<title>Antigravity</title>');
    },
  );
});
