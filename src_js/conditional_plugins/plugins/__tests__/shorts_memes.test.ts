import { createKeyboardCat, createRickroll } from '../utils/shorts_memes';

describe('rickroll card', () => {
  it('only contacts YouTube while the card is on screen', () => {
    const { body, onVisibilityChange } = createRickroll();
    expect(body.querySelector('iframe')).toBeNull();

    onVisibilityChange?.(true);
    const src = new URL(body.querySelector('iframe')!.src);
    expect(src.origin).toBe('https://www.youtube-nocookie.com');
    expect(src.searchParams.get('autoplay')).toBe('1');
    expect(src.searchParams.get('mute')).toBe('1');

    onVisibilityChange?.(false);
    expect(body.querySelector('iframe')).toBeNull();
  });
});

describe('cat card', () => {
  it('draws a cat', () => {
    expect(createKeyboardCat().body.querySelector('svg')).not.toBeNull();
  });
});
