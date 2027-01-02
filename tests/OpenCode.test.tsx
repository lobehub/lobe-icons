import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import OpenCode from '../src/OpenCode/components/Mono';

describe('OpenCode icon', () => {
  it('fills the lower part of the opening with a translucent panel', () => {
    const markup = renderToStaticMarkup(<OpenCode />);

    // https://opencode.ai/brand/files/opencode-logo-transparent-light.svg scaled to the 24x24 viewBox
    expect(markup).toContain('<path d="M16 18H8v-8h8v8z" fill-opacity=".2"></path>');
    expect(markup).toContain('<path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path>');
  });
});
