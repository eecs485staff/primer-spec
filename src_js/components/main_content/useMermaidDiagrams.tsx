/** @jsx JSXDom.h */
import { RefObject } from 'preact';
import * as JSXDom from 'jsx-dom';
import { clsx } from 'clsx';

/**
 * A custom hook that renders "mermaid code blocks" into actual mermaid
 * diagrams.
 * @param mainElRef A ref to the `<main>` element from MainContent
 */
export default function useMermaidDiagrams(
  mainElRef: RefObject<HTMLElement | null>,
  isDarkModeEnabled: boolean,
): () => void {
  if (!mainElRef.current) {
    throw new Error(
      'Primer Spec: Main Content: Expected main content ref to be initialized.',
    );
  }

  // (A heading titled "Mermaid" also defines `window.mermaid`, so check for the
  // library's function rather than just the name.)
  if (typeof window.mermaid?.render !== 'function') {
    return () => {};
  }
  // Remove any existing mermaid diagrams
  mainElRef.current
    .querySelectorAll('.primer-spec-mermaid-output')
    .forEach((oldDiagram) => oldDiagram.remove());

  const mermaidBlocks = mainElRef.current.querySelectorAll(
    'pre > code.language-mermaid',
  );
  if (mermaidBlocks.length === 0) {
    return () => {};
  }
  mermaid.initialize({ startOnLoad: false });

  mermaidBlocks.forEach((mermaidBlock, i) => {
    const content = (mermaidBlock as HTMLElement).innerText;
    const parent = mermaidBlock.parentElement as HTMLElement | null;
    if (parent == null) {
      return;
    }

    parent.style.display = 'none';

    // Prepare print colors while screen layout and font measurements are valid.
    // Light-mode pages can reuse their single diagram for both screen and print.
    const variants = isDarkModeEnabled ? ['print', 'screen'] : ['screen'];
    variants.forEach((variant) => {
      const diagramID = `diagram-${i}${variant === 'print' ? '-print' : ''}`;
      // The (empty) output is added to the page right away to keep diagrams in
      // place. If the diagrams are rendered again (say, the color mode changes)
      // before this one finishes, it's filled after being removed from the page,
      // which is harmless.
      const outputDiagram = (
        <div
          class={clsx('primer-spec-mermaid-output', {
            'primer-spec-mermaid-print':
              isDarkModeEnabled && variant === 'print',
            'primer-spec-mermaid-screen':
              isDarkModeEnabled && variant === 'screen',
          })}
          aria-label="Mermaid-enhanced diagram"
        />
      );
      parent.after(outputDiagram);

      // A theme chosen in the diagram's own source takes priority over this one.
      const theme =
        variant === 'screen' && isDarkModeEnabled ? 'dark' : 'default';
      mermaid
        .render(diagramID, content, { config: { theme } })
        .then(({ svg }) => {
          outputDiagram.innerHTML = svg;
          const svgEl = outputDiagram.querySelector('svg');
          if (svgEl == null) {
            throw new Error("The diagram didn't have an SVG.");
          }
          describeDiagram(svgEl, diagramID, {
            title: parent.dataset['title'],
            // If the spec author didn't add a description, use the diagram
            // source code. (It isn't great, but it's better than nothing.)
            description: parent.dataset['description'] || content,
          });
        })
        .catch((error) => {
          console.warn(
            "Primer Spec: Couldn't render a Mermaid diagram, so its source is shown instead.",
            error,
          );
          outputDiagram.remove();
          parent.style.display = '';
        });
    });
  });

  return () => {};
}

/**
 * Makes diagrams a bit more accessible to screen readers.
 * Based on pattern 11 from: https://www.deque.com/blog/creating-accessible-svgs/
 *
 * Mermaid adds its own `<title>` and `<desc>` if the diagram's source has
 * `accTitle` / `accDescr`. The spec author's `data-title` / `data-description`
 * replace those.
 */
function describeDiagram(
  svgEl: SVGElement,
  diagramID: string,
  { title, description }: { title?: string; description: string },
) {
  const upsert = (tag: 'title' | 'desc', text: string) => {
    let el = svgEl.querySelector(`:scope > ${tag}`);
    if (!el) {
      el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      svgEl.insertBefore(el, svgEl.firstChild);
    }
    el.id = `${diagramID}-${tag}`;
    el.textContent = text;
  };

  svgEl.setAttribute('role', 'img');
  if (!svgEl.querySelector(':scope > desc')) {
    upsert('desc', description);
  }
  if (title) {
    upsert('title', title);
    upsert('desc', description);
  }
  const labelledBy = Array.from(
    svgEl.querySelectorAll(':scope > title, :scope > desc'),
    (el) => el.id,
  );
  svgEl.setAttribute('aria-labelledby', labelledBy.join(' '));
}
