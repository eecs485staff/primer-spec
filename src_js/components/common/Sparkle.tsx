import { h } from 'preact';

// A curved four-point star.
const STAR_PATH =
  'M10 0C10.6 6.6 13.4 9.4 20 10C13.4 10.6 10.6 13.4 10 20C9.4 13.4 6.6 10.6 0 10C6.6 9.4 9.4 6.6 10 0Z';

function Star(props: { class: string }): h.JSX.Element {
  return (
    <svg
      class={`primer-spec-sparkle-star ${props.class}`}
      viewBox="0 0 20 20"
      focusable="false"
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

/**
 * A small, decorative pair of sparkles used to mark something as new. Every few
 * seconds the main star gives one quick turn while a smaller star twinkles in
 * and out, then both rest. The animation is disabled for users who prefer
 * reduced motion. Provide an accessible description separately.
 */
export default function Sparkle(): h.JSX.Element {
  return (
    <span class="primer-spec-sparkle" aria-hidden="true">
      <Star class="primer-spec-sparkle-main" />
      <Star class="primer-spec-sparkle-a" />
    </span>
  );
}
