import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import ProviderCombine from '../src/features/ProviderCombine';
import ProviderIcon from '../src/features/ProviderIcon';

describe('ProviderIcon brand resolution', () => {
  it.each(['typesafe', 'TypeSafe', 'typesafe-ai', 'typesafeai'])(
    'uses TypeSafe AI for provider %s',
    (provider) => {
      const markup = renderToStaticMarkup(<ProviderIcon provider={provider} type={'mono'} />);

      expect(markup).toContain('<title>TypeSafe AI</title>');
    },
  );

  it('uses TypeSafe AI in ProviderCombine for typesafe', () => {
    const markup = renderToStaticMarkup(<ProviderCombine provider={'typesafe'} type={'mono'} />);

    expect(markup).toContain('TypeSafe AI');
  });

  it.each([
    ['elevenlabs', 'ElevenLabs'],
    ['fishaudio', 'FishAudio'],
    ['doubaospeech', 'Doubao'],
  ])('maps the TTS provider %s to %s', (provider, title) => {
    const markup = renderToStaticMarkup(<ProviderIcon provider={provider} type={'mono'} />);

    expect(markup).toContain(`<title>${title}</title>`);
  });

  it('uses Vora Compute for provider vora', () => {
    const monoMarkup = renderToStaticMarkup(<ProviderIcon provider={'vora'} type={'mono'} />);
    const colorMarkup = renderToStaticMarkup(<ProviderIcon provider={'vora'} type={'color'} />);
    const combineMarkup = renderToStaticMarkup(
      <ProviderCombine provider={'vora'} type={'color'} />,
    );

    expect(monoMarkup).toContain('<title>Vora Compute</title>');
    expect(colorMarkup).toContain('#2EE59D');
    expect(combineMarkup).toContain('Vora Compute');
  });
});
