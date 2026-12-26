/**
 * @jest-environment-options {"url": "https://course.example.edu/spec/"}
 */

import type * as SessionModule from '../telemetrySession';

// The session module reads the site config when it loads, so it has to be
// imported (below) after this is set.
window.PrimerSpecConfig = {
  telemetryUrl: 'https://t.example.org',
} as typeof window.PrimerSpecConfig;

const sent: string[][] = [];
Object.defineProperty(navigator, 'sendBeacon', {
  configurable: true,
  value: (_url: string, data: Blob) => {
    // jsdom's Blob can't be read synchronously; record it for later.
    sent.push([_url]);
    pending.push(data);
    return true;
  },
});
const pending: Blob[] = [];

function readBlob(blob: Blob): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsText(blob);
  });
}

describe('telemetry session', () => {
  it('batches a view into one request when the page is hidden', async () => {
    const {
      startTelemetrySession,
      recordTelemetryEvent,
      recordTelemetryEventOnce,
    } = await (import('../telemetrySession') as Promise<typeof SessionModule>);
    startTelemetrySession();
    recordTelemetryEvent('subtheme:slate');
    recordTelemetryEventOnce('print');
    recordTelemetryEventOnce('print');
    expect(pending).toHaveLength(0); // Nothing is sent until the page is hidden.

    window.dispatchEvent(new Event('pagehide'));
    expect(pending).toHaveLength(1);
    expect(sent[0][0]).toBe('https://t.example.org/e');
    const { events } = JSON.parse(await readBlob(pending[0]));
    expect(events).toEqual([
      'view',
      expect.stringMatching(
        /^device:(narrow|medium|wide|xwide)-(touch|mouse)$/,
      ),
      'subtheme:slate',
      'print',
      'scroll-depth:0', // jsdom has no layout, so the page has no height.
    ]);

    // Hiding again doesn't resend or double-count this view.
    window.dispatchEvent(new Event('pagehide'));
    expect(pending).toHaveLength(1);
  });
});
