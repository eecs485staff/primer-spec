import { h } from 'preact';
import { clsx } from 'clsx';
import Sparkle from './Sparkle';
import IconType from './IconType';
import { Hoverable } from './Hoverable';
import { openExternalLink } from './openExternalLink';

export type InlineButtonPropsType = {
  icon: IconType;
  /**
   * Render the icon with a fixed width, so that swapping it for another
   * (fixed-width) icon doesn't shift the surrounding layout.
   */
  fixedWidthIcon?: boolean;
  floatRight?: boolean;
  /** Draw attention to the button with a small, temporary sparkle. */
  sparkle?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  /** The side on which to show `ariaLabel` as a tooltip. */
  tooltip?: 'e' | 'w';
};

export default function InlineButton(
  props: InlineButtonPropsType,
): h.JSX.Element {
  return (
    <Hoverable floatRight={props.floatRight}>
      <button
        class={clsx(
          'btn-link primer-spec-hoverable no-print',
          props.tooltip &&
            `tooltipped tooltipped-no-delay tooltipped-${props.tooltip}`,
          { 'primer-spec-has-sparkle': props.sparkle },
        )}
        onClick={
          props.onClick
            ? (event) => {
                event.preventDefault();
                props.onClick?.();
              }
            : undefined
        }
        aria-label={props.ariaLabel}
      >
        <i class={props.fixedWidthIcon ? `${props.icon} fa-fw` : props.icon} />
        {props.sparkle ? <Sparkle /> : null}
      </button>
    </Hoverable>
  );
}

export type InlineLinkButtonPropsType = {
  icon: IconType;
  floatRight?: boolean;
  href: string;
  download?: string | boolean;
  ariaLabel?: string;
  /** Called when the link is clicked, before it is followed. */
  onActivate?: () => void;
};

export function InlineLinkButton(
  props: InlineLinkButtonPropsType,
): h.JSX.Element {
  return (
    <Hoverable floatRight={props.floatRight}>
      <a
        class="btn-link primer-spec-hoverable no-print tooltipped tooltipped-no-delay tooltipped-w"
        role="button"
        href={props.href}
        onClick={(event) => {
          event.preventDefault();
          props.onActivate?.();
          openExternalLink({ url: props.href, download: props.download });
        }}
        aria-label={props.ariaLabel}
      >
        <i class={props.icon} />
      </a>
    </Hoverable>
  );
}
