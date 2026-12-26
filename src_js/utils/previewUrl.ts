/** The host that serves PR previews of Primer Spec and of course sites. */
export const PRIMER_SPEC_PREVIEW_HOSTNAME = 'preview.sesh.rs';

const GITHUB_REPO_REGEX_FROM_PREVIEW_URL =
  /^https:\/\/preview\.sesh\.rs\/previews\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/\d+\/(.*)/;

/**
 * Derives the published page URL from a preview URL of the form
 * https://preview.sesh.rs/previews/<org>/<repo>/<pr>/<path>
 * Returns null if the URL is not a preview URL.
 */
export function getProductionUrl(previewUrl: string): string | null {
  const matches = previewUrl.match(GITHUB_REPO_REGEX_FROM_PREVIEW_URL);
  if (!matches || matches.length < 4) {
    return null;
  }
  const org = matches[1];
  const repo = matches[2];
  // Drop the query string and hash; they don't apply to the published page.
  const path = matches[3].split(/[?#]/)[0];
  // User/org site repos (<org>.github.io) are served from the root.
  // Repos with custom domains are fine: GitHub Pages redirects
  // <org>.github.io/<repo>/ to the custom domain.
  if (repo.toLowerCase() === `${org}.github.io`.toLowerCase()) {
    return `https://${org}.github.io/${path}`;
  }
  return `https://${org}.github.io/${repo}/${path}`;
}
