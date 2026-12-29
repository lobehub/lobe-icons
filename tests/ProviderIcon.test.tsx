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

  it('uses the Codex artwork for chatgpt and keeps OpenAI for openai', () => {
    const chatgpt = renderToStaticMarkup(<ProviderIcon provider={'chatgpt'} type={'avatar'} />);
    const openai = renderToStaticMarkup(<ProviderIcon provider={'openai'} type={'avatar'} />);

    expect(chatgpt).toContain('<title>Codex</title>');
    expect(openai).toContain('<title>OpenAI</title>');
  });

  it('names the chatgpt wordmark ChatGPT, not Codex', () => {
    const markup = renderToStaticMarkup(<ProviderCombine provider={'chatgpt'} />);

    expect(markup).toContain('ChatGPT</span>');
    // Only the logo: the Codex text mark is not rendered.
    expect(markup.match(/<svg /g)).toHaveLength(1);
  });
});
