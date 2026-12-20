/**
 * Mermaid 9 reuses the same internal IDs (for example `arrowhead` or
 * `flowchart-pointEnd` on marker definitions) in every diagram it renders.
 * References like `marker-end="url(#arrowhead)"` resolve to the first element
 * with that ID in the *document*, so a diagram can end up using another
 * diagram's arrowheads. That breaks pages that render the same diagram twice
 * with different themes (e.g. a dark screen copy and a light print copy).
 *
 * This prefixes every ID inside the given SVG (except the root's own ID, which
 * Mermaid's scoped CSS selects on) with the SVG's ID, and rewrites the
 * references to those IDs: `url(#...)` in attributes, `href="#..."`, and ID
 * selectors in the SVG's `<style>` elements.
 */
export default function makeSvgIdsUnique(svg: SVGElement): void {
  const prefix = svg.id;
  if (!prefix) {
    return;
  }

  const elementsWithIds = Array.from(svg.querySelectorAll('[id]'));
  const idMap = new Map<string, string>();
  elementsWithIds.forEach((el) => {
    if (el.id) {
      idMap.set(el.id, `${prefix}-${el.id}`);
    }
  });
  if (idMap.size === 0) {
    return;
  }

  const rename = (id: string) => idMap.get(id) ?? id;

  // (1) ID selectors in embedded stylesheets, e.g. `#diagram-0 #arrowhead path`.
  // Match longest IDs first and require a non-identifier character after the ID
  // so that `#a` does not match the start of `#a-b`.
  const idPattern = Array.from(idMap.keys())
    .sort((a, b) => b.length - a.length)
    .map((id) => id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const selectorRegex = new RegExp(`#(${idPattern})(?![\\w-])`, 'g');
  svg.querySelectorAll('style').forEach((styleEl) => {
    if (styleEl.textContent) {
      styleEl.textContent = styleEl.textContent.replace(
        selectorRegex,
        (_match, id: string) => `#${rename(id)}`,
      );
    }
  });

  // (2) References from attributes: `url(#id)` (markers, clip paths, filters,
  // inline styles, ...) and `href="#id"` / `xlink:href="#id"` (<use>).
  const urlRegex = /url\((['"]?)#([^)'"]+)\1\)/g;
  [svg, ...Array.from(svg.querySelectorAll('*'))].forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      if (
        (attr.localName === 'href' || attr.name === 'xlink:href') &&
        attr.value.startsWith('#')
      ) {
        attr.value = `#${rename(attr.value.slice(1))}`;
      } else if (attr.value.includes('url(')) {
        attr.value = attr.value.replace(
          urlRegex,
          (_match, quote: string, id: string) =>
            `url(${quote}#${rename(id)}${quote})`,
        );
      }
    });
  });

  // (3) Finally, the IDs themselves.
  elementsWithIds.forEach((el) => {
    if (el.id) {
      el.id = rename(el.id);
    }
  });
}
