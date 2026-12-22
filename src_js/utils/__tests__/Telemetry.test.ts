import {
  isTelemetryOptedOutByBrowser,
  parseTelemetryUrl,
  sendTelemetryEvent,
} from '../Telemetry';

describe('parseTelemetryUrl', () => {
  it('accepts https URLs and strips trailing slashes', () => {
    expect(parseTelemetryUrl('https://t.example.org')).toBe(
      'https://t.example.org',
    );
    expect(parseTelemetryUrl(' https://t.example.org/ ')).toBe(
      'https://t.example.org',
    );
    expect(parseTelemetryUrl('https://t.example.org/api/')).toBe(
      'https://t.example.org/api',
    );
  });

  it('accepts http only for localhost', () => {
    expect(parseTelemetryUrl('http://localhost:3000')).toBe(
      'http://localhost:3000',
    );
    expect(parseTelemetryUrl('http://127.0.0.1:3000')).toBe(
      'http://127.0.0.1:3000',
    );
    expect(parseTelemetryUrl('http://t.example.org')).toBeNull();
  });

  it('rejects missing, empty and malformed values', () => {
    for (const bad of [
      undefined,
      null,
      '',
      '  ',
      'not a url',
      42,
      'javascript:alert(1)',
    ]) {
      expect(parseTelemetryUrl(bad)).toBeNull();
    }
  });
});

describe('isTelemetryOptedOutByBrowser', () => {
  it('detects Do Not Track and Global Privacy Control', () => {
    expect(isTelemetryOptedOutByBrowser({}, {})).toBe(false);
    expect(isTelemetryOptedOutByBrowser({ doNotTrack: '0' }, {})).toBe(false);
    expect(isTelemetryOptedOutByBrowser({ doNotTrack: '1' }, {})).toBe(true);
    expect(isTelemetryOptedOutByBrowser({ doNotTrack: 'yes' }, {})).toBe(true);
    expect(isTelemetryOptedOutByBrowser({ msDoNotTrack: '1' }, {})).toBe(true);
    expect(isTelemetryOptedOutByBrowser({}, { doNotTrack: '1' })).toBe(true);
    expect(
      isTelemetryOptedOutByBrowser({ globalPrivacyControl: true }, {}),
    ).toBe(true);
  });
});

describe('sendTelemetryEvent', () => {
  it('does nothing when telemetry is not configured', () => {
    const sendBeacon = jest.fn(() => true);
    sendTelemetryEvent(null, 'subtheme:slate', { sendBeacon });
    expect(sendBeacon).not.toHaveBeenCalled();
  });

  it('does nothing when the browser opts out', () => {
    const sendBeacon = jest.fn(() => true);
    sendTelemetryEvent('https://t.example.org', 'subtheme:slate', {
      sendBeacon,
      doNotTrack: '1',
    });
    sendTelemetryEvent('https://t.example.org', 'subtheme:slate', {
      sendBeacon,
      globalPrivacyControl: true,
    });
    expect(sendBeacon).not.toHaveBeenCalled();
  });

  it('beacons only the event name, as text/plain, to /e', async () => {
    const calls: Array<[string, BodyInit | null | undefined]> = [];
    const sendBeacon = (url: string, data?: BodyInit | null) => {
      calls.push([url, data]);
      return true;
    };
    sendTelemetryEvent('https://t.example.org', 'subtheme:slate', {
      sendBeacon,
    });
    expect(calls).toHaveLength(1);
    const [url, data] = calls[0];
    expect(url).toBe('https://t.example.org/e');
    const blob = data as Blob;
    expect(blob.type).toBe('text/plain');
    // (jsdom's Blob has no `text()`.)
    const text = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsText(blob);
    });
    expect(text).toBe('{"event":"subtheme:slate"}');
  });

  it('falls back to fetch without credentials when beacons fail', () => {
    const fetchMock = jest.fn(() => Promise.resolve(new Response(null)));
    (globalThis as unknown as { fetch: typeof fetchMock }).fetch = fetchMock;
    sendTelemetryEvent('https://t.example.org', 'mode:dark', {
      sendBeacon: () => false,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(url).toBe('https://t.example.org/e');
    expect(init.credentials).toBe('omit');
    expect(init.body).toBe('{"event":"mode:dark"}');
  });

  it('never throws', () => {
    expect(() =>
      sendTelemetryEvent('https://t.example.org', 'mode:dark', {
        sendBeacon: () => {
          throw new Error('boom');
        },
      }),
    ).not.toThrow();
  });
});
