import Config from '../Config';
import {
  MAX_EVENTS_PER_REQUEST,
  getDeviceClass,
  getScrollDepthBucket,
  getScrollSpeedBucket,
  isTelemetryOptedOutByBrowser,
  sendTelemetryEvents,
} from './Telemetry';

/**
 * Collects this page view's anonymous usage events (if the site has opted in)
 * and sends them all in one request when the reader leaves or hides the page.
 * See Telemetry.ts for what is and isn't sent.
 */

// Leave room for the events added when the page is hidden.
const MAX_QUEUED_EVENTS = MAX_EVENTS_PER_REQUEST - 5;
// Scrolling events further apart than this are separate scrolls.
const MAX_SCROLL_GAP_MS = 300;
// Don't report a scroll speed for less scrolling than this.
const MIN_SCROLL_MS_FOR_SPEED = 500;

const queue: string[] = [];
const events_recorded_once = new Set<string>();
let started = false;
let scroll_reported = false;

function isActive(): boolean {
  return Config.TELEMETRY_ACTIVE && !isTelemetryOptedOutByBrowser();
}

/** Queues an event, to be sent when the page is hidden. */
export function recordTelemetryEvent(event: string): void {
  if (!isActive() || queue.length >= MAX_QUEUED_EVENTS) {
    return;
  }
  queue.push(event);
}

/** Like `recordTelemetryEvent`, but at most once per page view. */
export function recordTelemetryEventOnce(event: string): void {
  if (events_recorded_once.has(event)) {
    return;
  }
  events_recorded_once.add(event);
  recordTelemetryEvent(event);
}

/** Starts counting this page view. Does nothing unless telemetry is active. */
export function startTelemetrySession(): void {
  if (started || !isActive()) {
    return;
  }
  started = true;

  recordTelemetryEvent('view');
  recordTelemetryEvent(
    `device:${getDeviceClass(
      window.innerWidth,
      window.matchMedia?.('(pointer: coarse)').matches ?? false,
    )}`,
  );

  // How far the reader scrolls, and how fast.
  let max_depth = 0;
  let last_y = window.scrollY;
  let last_time = 0;
  let scrolled_distance = 0;
  let scrolling_ms = 0;
  const updateDepth = () => {
    const total_height = document.documentElement.scrollHeight;
    if (total_height > 0) {
      max_depth = Math.max(
        max_depth,
        (window.scrollY + window.innerHeight) / total_height,
      );
    }
  };
  // (Depth is deliberately not measured now: the page's content isn't rendered
  // yet, so it would look like the whole page is already in view.)
  window.addEventListener(
    'scroll',
    () => {
      const now = performance.now();
      const y = window.scrollY;
      if (last_time && now - last_time <= MAX_SCROLL_GAP_MS) {
        scrolled_distance += Math.abs(y - last_y);
        scrolling_ms += now - last_time;
      }
      last_y = y;
      last_time = now;
      updateDepth();
    },
    { passive: true },
  );

  const flush = () => {
    if (!scroll_reported) {
      scroll_reported = true;
      updateDepth();
      queue.push(`scroll-depth:${getScrollDepthBucket(max_depth)}`);
      if (scrolling_ms >= MIN_SCROLL_MS_FOR_SPEED) {
        queue.push(
          `scroll-speed:${getScrollSpeedBucket(
            (scrolled_distance / scrolling_ms) * 1000,
          )}`,
        );
      }
    }
    if (queue.length > 0) {
      sendTelemetryEvents(Config.TELEMETRY_URL, queue.splice(0));
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flush();
    }
  });
  window.addEventListener('pagehide', flush);

  // Printing (including "Save as PDF" from the browser's print dialog).
  window.addEventListener('beforeprint', () =>
    recordTelemetryEventOnce('print'),
  );

  // Which kinds of sidebar links readers use. Only the kind of link is
  // recorded, never where it goes.
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) {
        return;
      }
      if (target.closest('.primer-spec-sidebar .primer-spec-toc a')) {
        recordTelemetryEvent('sidebar:link-section');
        return;
      }
      const sitemap_link = target.closest(
        '.primer-spec-sidebar summary[role="link"]',
      );
      if (sitemap_link) {
        recordTelemetryEvent(
          sitemap_link.classList.contains('primer-spec-toc-sitemap-external')
            ? 'sidebar:link-external'
            : 'sidebar:link-sitemap',
        );
      }
    },
    { capture: true, passive: true },
  );
}
