// The subthemes module reads the site config when it loads.
window.PrimerSpecConfig = {} as typeof window.PrimerSpecConfig;

describe('stored subtheme name', () => {
  let getStoredSubthemeName: () => string;

  beforeAll(async () => {
    ({ getStoredSubthemeName } = await import('../index'));
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  test('a current name is unchanged', () => {
    window.localStorage.setItem('spec_subtheme_name', 'slate');
    expect(getStoredSubthemeName()).toBe('slate');
  });

  test('a removed subtheme falls back to the default', () => {
    window.localStorage.setItem('spec_subtheme_name', 'xcode-civic');
    expect(getStoredSubthemeName()).toBe('default');
  });

  test('an unknown name falls back to the default', () => {
    window.localStorage.setItem('spec_subtheme_name', 'no-such-theme');
    expect(getStoredSubthemeName()).toBe('default');
  });
});
