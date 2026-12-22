/**
 * Optional, anonymous, aggregate usage counts. Off unless the site owner opts in
 * by setting `primerSpec.telemetryUrl` in `_config.yml`.
 *
 * What is sent: a single event name such as `subtheme:slate`, in the body of a
 * request. No cookies, identifiers, page address or other data is attached, and
 * nothing is stored on the reader's device. The service only keeps a count per
 * (day, event); see https://github.com/seshrs/primer-spec-telemetry.
 *
 * Nothing is sent if the browser signals Do Not Track or Global Privacy Control.
 */

/** Where to read about exactly what is collected. */
export const TELEMETRY_INFO_URL =
  'https://github.com/seshrs/primer-spec-telemetry#what-is-collected';

type NavigatorWithPrivacySignals = {
  doNotTrack?: string | null;
  msDoNotTrack?: string | null;
  globalPrivacyControl?: boolean;
  sendBeacon?: (url: string, data?: BodyInit | null) => boolean;
};

/**
 * Validates the configured service address. It must be an https URL (or
 * http://localhost, for development). Returns it without a trailing slash, or
 * null if it is missing or invalid.
 */
export function parseTelemetryUrl(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.trim() === '') {
    return null;
  }
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  const is_local_dev =
    url.protocol === 'http:' &&
    (url.hostname === 'localhost' || url.hostname === '127.0.0.1');
  if (url.protocol !== 'https:' && !is_local_dev) {
    return null;
  }
  return `${url.origin}${url.pathname}`.replace(/\/+$/, '');
}

/** True if the browser asks not to be tracked (Do Not Track or GPC). */
export function isTelemetryOptedOutByBrowser(
  nav: NavigatorWithPrivacySignals = navigator as NavigatorWithPrivacySignals,
  win: { doNotTrack?: string | null } = window as unknown as {
    doNotTrack?: string | null;
  },
): boolean {
  return (
    nav.globalPrivacyControl === true ||
    nav.doNotTrack === '1' ||
    nav.doNotTrack === 'yes' ||
    nav.msDoNotTrack === '1' ||
    win.doNotTrack === '1'
  );
}

/**
 * Sends one event, if telemetry is configured and the browser has not opted
 * out. Never throws and never blocks.
 */
export function sendTelemetryEvent(
  baseUrl: string | null,
  event: string,
  nav: NavigatorWithPrivacySignals = navigator as NavigatorWithPrivacySignals,
): void {
  if (!baseUrl || isTelemetryOptedOutByBrowser(nav)) {
    return;
  }
  try {
    const url = `${baseUrl}/e`;
    // A text/plain body is a "simple" request, so no CORS preflight is needed.
    const body = JSON.stringify({ event });
    if (nav.sendBeacon?.(url, new Blob([body], { type: 'text/plain' }))) {
      return;
    }
    void fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body,
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => undefined);
  } catch {
    // Telemetry must never affect the page.
  }
}
