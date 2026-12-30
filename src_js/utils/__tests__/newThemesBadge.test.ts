import {
  NEW_THEMES_BADGE_MAX_PAGE_LOADS,
  dismissNewThemesBadge,
  recordPageLoadAndShouldShowNewThemesBadge,
} from '../newThemesBadge';

describe('new themes badge', () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  test('is shown for the first few page loads, then stops', () => {
    for (let i = 0; i < NEW_THEMES_BADGE_MAX_PAGE_LOADS; i++) {
      expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(true);
    }
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(false);
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(false);
  });

  test('is not shown again after being dismissed', () => {
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(true);
    dismissNewThemesBadge();
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(false);
  });

  test('can be dismissed before it was ever shown', () => {
    dismissNewThemesBadge();
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(false);
  });

  test('treats a corrupt stored count as the first page load', () => {
    recordPageLoadAndShouldShowNewThemesBadge();
    const [key] = Object.keys(window.localStorage);
    window.localStorage.setItem(key, 'not-a-number');
    expect(recordPageLoadAndShouldShowNewThemesBadge()).toBe(true);
    expect(window.localStorage.getItem(key)).toBe('1');
  });
});
