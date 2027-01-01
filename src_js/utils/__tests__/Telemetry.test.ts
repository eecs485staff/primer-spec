import {
  getDeviceClass,
  getScrollDepthBucket,
  getScrollSpeedBucket,
  isTelemetryEnvironment,
  isTelemetryOptedOutByBrowser,
  parseTelemetryUrl,
  sendTelemetryEvent,
  sendTelemetryEvents,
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
    expect(text).toBe('{"events":["subtheme:slate"]}');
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
    expect(init.body).toBe('{"events":["mode:dark"]}');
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

describe('sendTelemetryEvents', () => {
  it('sends many events in one request, capped at 50, and nothing when empty', () => {
    const bodies: Array<BodyInit | null | undefined> = [];
    const sendBeacon = (_url: string, data?: BodyInit | null) => {
      bodies.push(data);
      return true;
    };
    sendTelemetryEvents('https://t.example.org', [], { sendBeacon });
    expect(bodies).toHaveLength(0);
    const many = Array.from({ length: 80 }, () => 'view');
    sendTelemetryEvents('https://t.example.org', many, { sendBeacon });
    expect(bodies).toHaveLength(1);
  });
});

describe('isTelemetryEnvironment', () => {
  const real = {
    protocol: 'https:',
    hostname: 'eecs485staff.github.io',
    userAgent: 'Mozilla/5.0 (Macintosh) Chrome/130.0.0.0 Safari/537.36',
    webdriver: false,
  };

  it('allows real readers on real sites', () => {
    expect(isTelemetryEnvironment(real)).toBe(true);
    expect(isTelemetryEnvironment({ ...real, protocol: 'http:' })).toBe(true);
  });

  it('excludes PDF generation, previews, local development and automation', () => {
    for (const env of [
      { ...real, protocol: 'file:', hostname: '' },
      { ...real, hostname: 'preview.sesh.rs' },
      { ...real, hostname: 'localhost' },
      { ...real, hostname: 'app.localhost' },
      { ...real, hostname: '127.0.0.1' },
      { ...real, hostname: '[::1]' },
      { ...real, webdriver: true },
      { ...real, userAgent: 'Mozilla/5.0 HeadlessChrome/130.0.0.0 Safari' },
    ]) {
      expect(isTelemetryEnvironment(env)).toBe(false);
    }
  });
});

describe('getDeviceClass', () => {
  it('buckets viewport width and primary input', () => {
    expect(getDeviceClass(390, true)).toBe('narrow-touch');
    expect(getDeviceClass(767, false)).toBe('narrow-mouse');
    expect(getDeviceClass(768, true)).toBe('medium-touch');
    expect(getDeviceClass(1279, false)).toBe('medium-mouse');
    expect(getDeviceClass(1280, false)).toBe('wide-mouse');
    expect(getDeviceClass(1919, false)).toBe('wide-mouse');
    expect(getDeviceClass(2560, false)).toBe('xwide-mouse');
  });
});

describe('scroll buckets', () => {
  it('buckets depth', () => {
    expect(getScrollDepthBucket(0.1)).toBe(0);
    expect(getScrollDepthBucket(0.25)).toBe(25);
    expect(getScrollDepthBucket(0.6)).toBe(50);
    expect(getScrollDepthBucket(0.99)).toBe(75);
    expect(getScrollDepthBucket(1)).toBe(100);
    expect(getScrollDepthBucket(1.2)).toBe(100);
  });

  it('buckets speed', () => {
    expect(getScrollSpeedBucket(100)).toBe('slow');
    expect(getScrollSpeedBucket(400)).toBe('medium');
    expect(getScrollSpeedBucket(1199)).toBe('medium');
    expect(getScrollSpeedBucket(1200)).toBe('fast');
  });
});
