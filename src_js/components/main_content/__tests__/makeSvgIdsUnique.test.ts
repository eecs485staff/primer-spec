import makeSvgIdsUnique from '../makeSvgIdsUnique';

function renderSvg(rootId: string, fill: string): SVGSVGElement {
  const container = document.createElement('div');
  container.innerHTML = `
    <svg id="${rootId}" xmlns="http://www.w3.org/2000/svg"
         xmlns:xlink="http://www.w3.org/1999/xlink">
      <style>
        #${rootId} { font-family: sans-serif; }
        #${rootId} #arrowhead path { fill: ${fill}; }
        #${rootId} #arrowhead-extra { fill: #333; }
        #${rootId} .label { color: #fff; }
      </style>
      <defs>
        <marker id="arrowhead"><path d="M0,0 L1,1" /></marker>
        <marker id="arrowhead-extra"><path d="M0,0 L1,1" /></marker>
        <symbol id="computer"><rect /></symbol>
      </defs>
      <g class="label"><use xlink:href="#computer" /><use href="#computer" /></g>
      <path id="edge" marker-end="url(#arrowhead)"
            style="marker-start: url('#arrowhead-extra')" />
      <path marker-end="url(#some-id-from-elsewhere)" />
    </svg>`;
  document.body.appendChild(container);
  return container.querySelector('svg') as SVGSVGElement;
}

describe('makeSvgIdsUnique', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('prefixes IDs with the root SVG ID but keeps the root ID', () => {
    const svg = renderSvg('diagram-0', 'red');
    makeSvgIdsUnique(svg);
    expect(svg.id).toBe('diagram-0');
    expect(Array.from(svg.querySelectorAll('[id]')).map((el) => el.id)).toEqual(
      [
        'diagram-0-arrowhead',
        'diagram-0-arrowhead-extra',
        'diagram-0-computer',
        'diagram-0-edge',
      ],
    );
  });

  test('rewrites url(#...) references in attributes and inline styles', () => {
    const svg = renderSvg('diagram-0', 'red');
    makeSvgIdsUnique(svg);
    const paths = svg.querySelectorAll('path[marker-end]');
    expect(paths[0].getAttribute('marker-end')).toBe(
      'url(#diagram-0-arrowhead)',
    );
    expect(svg.querySelector('#diagram-0-edge')?.getAttribute('style')).toBe(
      "marker-start: url('#diagram-0-arrowhead-extra')",
    );
    // References to IDs that aren't in this SVG are left alone.
    expect(paths[1].getAttribute('marker-end')).toBe(
      'url(#some-id-from-elsewhere)',
    );
  });

  test('rewrites <use> hrefs', () => {
    const svg = renderSvg('diagram-0', 'red');
    makeSvgIdsUnique(svg);
    const uses = svg.querySelectorAll('use');
    expect(uses[0].getAttribute('xlink:href')).toBe('#diagram-0-computer');
    expect(uses[1].getAttribute('href')).toBe('#diagram-0-computer');
  });

  test('rewrites ID selectors in <style> without touching other text', () => {
    const svg = renderSvg('diagram-0', 'red');
    makeSvgIdsUnique(svg);
    const css = svg.querySelector('style')?.textContent ?? '';
    expect(css).toContain('#diagram-0 { font-family: sans-serif; }');
    expect(css).toContain('#diagram-0 #diagram-0-arrowhead path');
    // `#arrowhead-extra` must not be mangled by the shorter `#arrowhead` ID.
    expect(css).toContain('#diagram-0 #diagram-0-arrowhead-extra');
    expect(css).not.toContain('#diagram-0-arrowhead-extra-extra');
    // Hex colors are not IDs.
    expect(css).toContain('color: #fff');
    expect(css).toContain('fill: #333');
  });

  test('two renders of the same diagram no longer share IDs', () => {
    const first = renderSvg('diagram-0', 'lightgray');
    const second = renderSvg('diagram-0-print', '#333');
    makeSvgIdsUnique(first);
    makeSvgIdsUnique(second);

    const ids = Array.from(document.querySelectorAll('[id]')).map(
      (el) => el.id,
    );
    expect(new Set(ids).size).toBe(ids.length);

    // Each diagram's marker reference resolves inside its own SVG.
    [first, second].forEach((svg) => {
      const ref = svg
        .querySelector('path[marker-end]')
        ?.getAttribute('marker-end');
      const id = ref?.match(/#([^)]+)\)/)?.[1] as string;
      expect(document.getElementById(id)?.closest('svg')).toBe(svg);
    });
  });

  test('does nothing for an SVG without a root ID', () => {
    const svg = renderSvg('', 'red');
    svg.removeAttribute('id');
    expect(() => makeSvgIdsUnique(svg)).not.toThrow();
    expect(svg.querySelector('marker')?.id).toBe('arrowhead');
  });
});
