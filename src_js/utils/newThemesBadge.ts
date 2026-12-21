import Storage from './Storage';

/**
 * Identifies the current "new subthemes" announcement. Change it (and
 * NEW_SUBTHEME_NAMES) when more subthemes are added, so that visitors who
 * dismissed the previous announcement see the new one.
 */
const NEW_THEMES_BADGE_ID = '2026-12';
const STORAGE_KEY = `spec_new_themes_badge_${NEW_THEMES_BADGE_ID}`;
const DISMISSED = 'dismissed';

/** Subthemes that are marked as "new" in the settings pane. */
export const NEW_SUBTHEME_NAMES: ReadonlyArray<string> = [
  'slate',
  'harbor',
  'ember',
];

/** The announcement is shown for this many page loads (including the first). */
export const NEW_THEMES_BADGE_MAX_PAGE_LOADS = 3;

/**
 * Record a page load and report whether the "new themes" announcement should
 * be shown on this page load. Call this once per page load.
 *
 * The announcement stops once it has been dismissed or has been shown for
 * NEW_THEMES_BADGE_MAX_PAGE_LOADS page loads. If nothing can be persisted
 * (localStorage is unavailable) page loads can't be counted, so it is shown on
 * every page load (until the settings are opened).
 */
export function recordPageLoadAndShouldShowNewThemesBadge(): boolean {
  const stored = Storage.get(STORAGE_KEY);
  if (stored === DISMISSED) {
    return false;
  }
  const page_loads = (parseInt(stored ?? '', 10) || 0) + 1;
  if (page_loads > NEW_THEMES_BADGE_MAX_PAGE_LOADS) {
    Storage.set(STORAGE_KEY, DISMISSED);
    return false;
  }
  Storage.set(STORAGE_KEY, page_loads.toString());
  return true;
}

/** Stop showing the "new themes" announcement on future page loads. */
export function dismissNewThemesBadge(): void {
  Storage.set(STORAGE_KEY, DISMISSED);
}
