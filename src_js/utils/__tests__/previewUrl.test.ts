import { getProductionUrl } from '../previewUrl';

const PREVIEW = 'https://preview.sesh.rs/previews';

describe('getProductionUrl', () => {
  it('handles a plain repo', () => {
    expect(
      getProductionUrl(`${PREVIEW}/eecs485staff/p1-insta485/12/index.html`),
    ).toBe('https://eecs485staff.github.io/p1-insta485/index.html');
  });

  it('handles a repo with dots', () => {
    expect(
      getProductionUrl(`${PREVIEW}/eecs280staff/eecs280.org/3/p1.html`),
    ).toBe('https://eecs280staff.github.io/eecs280.org/p1.html');
  });

  it('omits the repo for <org>.github.io repos (case-insensitive)', () => {
    expect(
      getProductionUrl(
        `${PREVIEW}/eecs485staff/eecs485staff.github.io/4/a/b.html`,
      ),
    ).toBe('https://eecs485staff.github.io/a/b.html');
    expect(
      getProductionUrl(
        `${PREVIEW}/EECS485Staff/eecs485staff.GitHub.io/4/a.html`,
      ),
    ).toBe('https://EECS485Staff.github.io/a.html');
  });

  it('does not treat other dotted repos as site repos', () => {
    expect(getProductionUrl(`${PREVIEW}/org/other.github.io/4/a.html`)).toBe(
      'https://org.github.io/other.github.io/a.html',
    );
  });

  it('handles nested paths', () => {
    expect(getProductionUrl(`${PREVIEW}/org/repo/1/a/b/c.html`)).toBe(
      'https://org.github.io/repo/a/b/c.html',
    );
  });

  it('handles the root path', () => {
    expect(getProductionUrl(`${PREVIEW}/org/repo/1/`)).toBe(
      'https://org.github.io/repo/',
    );
    expect(getProductionUrl(`${PREVIEW}/org/org.github.io/1/`)).toBe(
      'https://org.github.io/',
    );
  });

  it('strips query string and hash', () => {
    expect(getProductionUrl(`${PREVIEW}/org/repo/1/p.html?x=1#sec`)).toBe(
      'https://org.github.io/repo/p.html',
    );
    expect(getProductionUrl(`${PREVIEW}/org/repo/1/?x=1`)).toBe(
      'https://org.github.io/repo/',
    );
    expect(getProductionUrl(`${PREVIEW}/org/repo/1/#top`)).toBe(
      'https://org.github.io/repo/',
    );
  });

  it('returns null for non-preview URLs', () => {
    expect(getProductionUrl('https://example.com/a/b/1/c')).toBeNull();
  });
});
