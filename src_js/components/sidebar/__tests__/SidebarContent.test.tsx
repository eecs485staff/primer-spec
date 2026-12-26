import { h, render } from 'preact';
import SidebarContent from '../SidebarContent';
import type { SitemapType } from '../getSitemapUrls';

// Config reads the settings that the spec layout puts on the page.
jest.mock('../../../Config', () => ({}));

const SITEMAP: SitemapType = {
  rootPage: { url: '/', path: 'index.md', title: 'Home' },
  siteUrls: [{ url: '/setup', path: 'setup.md', title: 'Setup' }],
};

function renderCurrentPageEntry(
  current: 'rootPage' | 'subpage',
  hasTocEntries: boolean,
): HTMLElement {
  const sitemap: SitemapType = {
    rootPage: { ...SITEMAP.rootPage, current: current === 'rootPage' },
    siteUrls: [{ ...SITEMAP.siteUrls[0], current: current === 'subpage' }],
  };
  const container = document.createElement('div');
  render(
    <SidebarContent sitemap={sitemap} hasTocEntries={hasTocEntries}>
      <nav />
    </SidebarContent>,
    container,
  );
  return container.querySelector('summary.primer-spec-toc-active')!;
}

describe.each(['rootPage', 'subpage'] as const)(
  'current %s in the sitemap',
  (current) => {
    it('is expandable when it has headings', () => {
      const summary = renderCurrentPageEntry(current, true);

      expect(summary.classList.contains('primer-spec-toc-sitemap-empty')).toBe(
        false,
      );
      expect(summary.hasAttribute('tabindex')).toBe(false);
    });

    it('cannot be collapsed or focused when it has no headings', () => {
      const summary = renderCurrentPageEntry(current, false);
      const click = new MouseEvent('click', { cancelable: true });
      summary.dispatchEvent(click);

      expect(summary.classList.contains('primer-spec-toc-sitemap-empty')).toBe(
        true,
      );
      expect(summary.getAttribute('tabindex')).toBe('-1');
      expect(click.defaultPrevented).toBe(true);
    });
  },
);
