import { h } from 'preact';

/**
 * A small, decorative sparkle used to mark something as new. It twinkles a few
 * times and then rests; the animation is disabled for users who prefer
 * reduced motion. Provide an accessible description separately.
 */
export default function Sparkle(): h.JSX.Element {
  return (
    <span class="primer-spec-sparkle" aria-hidden="true">
      ✦
    </span>
  );
}
