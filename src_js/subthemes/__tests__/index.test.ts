import { SUBTHEME_ALIASES } from '../RegisteredSubthemes';

// The subthemes module reads the site config when it loads.
window.PrimerSpecConfig = {} as typeof window.PrimerSpecConfig;

describe('subtheme names', () => {
  let getStoredSubthemeName: () => string;
  let Subthemes: Record<string, unknown>;

  beforeAll(async () => {
    ({ getStoredSubthemeName, Subthemes } = await import('../index'));
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  test('aliases point at registered subthemes', () => {
    for (const [retired, replacement] of Object.entries(SUBTHEME_ALIASES)) {
      expect(Subthemes[retired]).toBeUndefined();
      expect(Subthemes[replacement]).toBeDefined();
    }
  });

  test('a stored retired name resolves to its replacement', () => {
    window.localStorage.setItem('spec_subtheme_name', 'xcode-civic');
    expect(getStoredSubthemeName()).toBe('harbor');
  });

  test('a stored current name is unchanged', () => {
    window.localStorage.setItem('spec_subtheme_name', 'slate');
    expect(getStoredSubthemeName()).toBe('slate');
  });

  test('an unknown name falls back to the default', () => {
    window.localStorage.setItem('spec_subtheme_name', 'no-such-theme');
    expect(getStoredSubthemeName()).toBe('default');
  });
});
