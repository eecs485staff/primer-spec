/**
 * Optional, anonymous, aggregate usage counts. Off unless the site owner opts in
 * by setting `primerSpec.telemetryUrl` in `_config.yml`.
 *
 * What is sent: a short list of event names such as `view`, `subtheme:slate` or
 * `device:wide-mouse`, in the body of one request when the reader leaves the
 * page. No cookies, identifiers, page address or other data is attached, and
 * nothing is stored on the reader's device. The service only keeps a count per
 * (day, event), so events can't be linked to each other or to a person. See
 * https://github.com/seshrs/primer-spec-telemetry for the full list of events.
 *
 * Nothing is sent if the browser signals Do Not Track or Global Privacy Control,
 * or when the page is loaded by CI, a preview build, PDF generation, an automated
 * browser or a local development server.
 */

import { PRIMER_SPEC_PREVIEW_HOSTNAME } from './previewUrl';

/** Where to read about exactly what is collected. */
export const TELEMETRY_INFO_URL =
  'https://github.com/seshrs/primer-spec-telemetry#what-is-collected';

/** The most events sent in one request (the service enforces the same limit). */
export const MAX_EVENTS_PER_REQUEST = 50;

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

type EnvironmentType = {
  protocol: string;
  hostname: string;
  userAgent: string;
  webdriver?: boolean;
};

/**
 * Whether this page is being viewed by a real reader on a real site, as opposed
 * to CI, a PR preview, PDF generation (headless Chrome opening the built
 * `file://` pages), an automated browser, or a local development server. None of
 * those should be counted.
 */
export function isTelemetryEnvironment(
  env: EnvironmentType = {
    protocol: window.location.protocol,
    hostname: window.location.hostname,
    userAgent: navigator.userAgent,
    webdriver: (navigator as { webdriver?: boolean }).webdriver,
  },
): boolean {
  if (env.protocol !== 'https:' && env.protocol !== 'http:') {
    return false; // e.g. file:// pages opened to generate PDFs
  }
  const hostname = env.hostname.toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname === PRIMER_SPEC_PREVIEW_HOSTNAME
  ) {
    return false;
  }
  if (env.webdriver === true || /HeadlessChrome/i.test(env.userAgent)) {
    return false;
  }
  return true;
}

/**
 * A coarse class for the reader's screen: the viewport width, and whether their
 * primary pointer is a touchscreen. For example `narrow-touch` is typically a
 * phone, `medium-touch` a tablet, `wide-mouse` a laptop, and `xwide-mouse` a
 * large monitor.
 */
export function getDeviceClass(
  viewportWidth: number,
  primaryInputIsTouch: boolean,
): string {
  let size = 'narrow'; // < 768px
  if (viewportWidth >= 1920) {
    size = 'xwide';
  } else if (viewportWidth >= 1280) {
    size = 'wide';
  } else if (viewportWidth >= 768) {
    size = 'medium';
  }
  return `${size}-${primaryInputIsTouch ? 'touch' : 'mouse'}`;
}

/** The furthest point reached in the page, rounded down to a bucket. */
export function getScrollDepthBucket(depthFraction: number): number {
  const percent = depthFraction * 100;
  if (percent >= 100) {
    return 100;
  }
  for (const bucket of [75, 50, 25]) {
    if (percent >= bucket) {
      return bucket;
    }
  }
  return 0;
}

/** The reader's average scrolling speed, as slow, medium or fast. */
export function getScrollSpeedBucket(pixelsPerSecond: number): string {
  if (pixelsPerSecond >= 1200) {
    return 'fast';
  }
  return pixelsPerSecond >= 400 ? 'medium' : 'slow';
}

/**
 * Sends events in a single request, if telemetry is configured and the browser
 * has not opted out. Never throws and never blocks.
 */
export function sendTelemetryEvents(
  baseUrl: string | null,
  events: ReadonlyArray<string>,
  nav: NavigatorWithPrivacySignals = navigator as NavigatorWithPrivacySignals,
): void {
  if (!baseUrl || events.length === 0 || isTelemetryOptedOutByBrowser(nav)) {
    return;
  }
  try {
    const url = `${baseUrl}/e`;
    // A text/plain body is a "simple" request, so no CORS preflight is needed.
    const body = JSON.stringify({
      events: events.slice(0, MAX_EVENTS_PER_REQUEST),
    });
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

/** Sends a single event. See `sendTelemetryEvents`. */
export function sendTelemetryEvent(
  baseUrl: string | null,
  event: string,
  nav?: NavigatorWithPrivacySignals,
): void {
  sendTelemetryEvents(baseUrl, [event], nav);
}
