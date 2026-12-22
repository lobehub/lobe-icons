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

  it('uses UncensoredLabs in ProviderIcon and ProviderCombine for uncensoredlabs', () => {
    const iconMarkup = renderToStaticMarkup(
      <ProviderIcon provider={'uncensoredlabs'} type={'mono'} />,
    );
    const combineMarkup = renderToStaticMarkup(
      <ProviderCombine provider={'uncensoredlabs'} type={'mono'} />,
    );

    expect(iconMarkup).toContain('<title>UncensoredLabs</title>');
    expect(combineMarkup).toContain('UncensoredLabs');
  });

  it.each([
    ['elevenlabs', 'ElevenLabs'],
    ['fishaudio', 'FishAudio'],
    ['doubaospeech', 'Doubao'],
  ])('maps the TTS provider %s to %s', (provider, title) => {
    const markup = renderToStaticMarkup(<ProviderIcon provider={provider} type={'mono'} />);

    expect(markup).toContain(`<title>${title}</title>`);
  });
});
