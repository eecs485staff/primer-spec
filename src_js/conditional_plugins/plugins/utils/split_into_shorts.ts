export type Short = {
  /** The text of the heading that the card falls under, if any. */
  heading: string;
  /** The ID of that heading, to link back to the spec. */
  anchor: string;
  /** Elements of the spec shown on the card. These are NOT copies. */
  blocks: HTMLElement[];
};

/** Start a new card once the current one has this much text. */
const CARD_TEXT_LENGTH = 400;
/** A lead-in shorter than this stays with the block that follows it. */
const LEAD_IN_TEXT_LENGTH = 200;
/** Blocks that are too large to share a card. */
const LARGE_BLOCKS = 'pre, table, img, svg, iframe, video, details';

/**
 * Split the spec into bite-sized cards. A card never spans two headings.
 *
 * @param content The element containing the rendered spec
 */
export function splitIntoShorts(content: Element): Short[] {
  const shorts: Short[] = [];
  let heading = '';
  let anchor = '';
  let blocks: HTMLElement[] = [];
  let textLength = 0;

  const finishCard = () => {
    if (blocks.length > 0) {
      shorts.push({ heading, anchor, blocks });
    }
    blocks = [];
    textLength = 0;
  };

  const visit = (parent: Element) => {
    for (const child of parent.children) {
      if (
        !(child instanceof HTMLElement) ||
        child.matches('script, style, hr') ||
        window.getComputedStyle(child).display === 'none'
      ) {
        continue;
      }

      if (child.matches('h1, h2, h3, h4, h5, h6')) {
        finishCard();
        heading = child.textContent?.trim() ?? '';
        anchor = child.id;
      } else if (child.querySelector('h1, h2, h3, h4, h5, h6')) {
        // A wrapper around whole sections.
        visit(child);
      } else if (
        child.matches(LARGE_BLOCKS) ||
        child.querySelector(LARGE_BLOCKS)
      ) {
        if (textLength >= LEAD_IN_TEXT_LENGTH) {
          finishCard();
        }
        blocks.push(child);
        finishCard();
      } else {
        blocks.push(child);
        textLength += child.textContent?.trim().length ?? 0;
        if (textLength >= CARD_TEXT_LENGTH) {
          finishCard();
        }
      }
    }
  };

  visit(content);
  finishCard();
  return shorts;
}
