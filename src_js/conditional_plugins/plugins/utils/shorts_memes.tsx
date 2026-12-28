/** @jsx JSXDom.h */
import * as JSXDom from 'jsx-dom';

/** A card that isn't part of the spec. */
export type Meme = {
  title: string;
  hook: string;
  sticker: string;
  body: HTMLElement;
  /** Called as the card scrolls on and off the screen. */
  onVisibilityChange?: (visible: boolean) => void;
};

const YOUTUBE_ORIGIN = 'https://www.youtube-nocookie.com';
// The official music video, on Rick Astley's channel.
const VIDEO_ID = 'dQw4w9WgXcQ';

/**
 * The video autoplays, muted because browsers may block it otherwise. The player
 * only exists while its card is on screen, so YouTube isn't contacted by
 * readers who never get that far.
 */
export function createRickroll(): Meme {
  const screen = (<div class="shorts-video" />) as HTMLElement;
  let player: HTMLIFrameElement | null = null;

  const soundButton = (
    <button
      class="btn shorts-sound"
      hidden
      onClick={() => {
        for (const func of ['unMute', 'playVideo']) {
          player?.contentWindow?.postMessage(
            JSON.stringify({ event: 'command', func, args: [] }),
            YOUTUBE_ORIGIN,
          );
        }
        soundButton.hidden = true;
      }}
    >
      🔊 Tap for sound
    </button>
  ) as HTMLButtonElement;

  return {
    title: 'Important update',
    hook: 'the staff recorded a message for you',
    sticker: '🕺',
    body: (
      <div class="shorts-meme">
        {screen}
        {soundButton}
      </div>
    ) as HTMLElement,
    onVisibilityChange(visible) {
      if (visible && !player) {
        const params = new URLSearchParams({
          autoplay: '1',
          mute: '1',
          playsinline: '1',
          loop: '1',
          playlist: VIDEO_ID,
          enablejsapi: '1',
          origin: window.location.origin,
        });
        player = (
          <iframe
            src={`${YOUTUBE_ORIGIN}/embed/${VIDEO_ID}?${params}`}
            title="A very important video"
            allow="autoplay; encrypted-media"
            // YouTube refuses to play without a referrer.
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) as HTMLIFrameElement;
        screen.appendChild(player);
        soundButton.hidden = false;
      } else if (!visible && player) {
        player.remove();
        player = null;
        soundButton.hidden = true;
      }
    },
  };
}

/** A cat hard at work, drawn here. */
export function createKeyboardCat(): Meme {
  const svg = `
<svg viewBox="0 0 240 200" role="img" aria-label="A cat typing furiously on a laptop">
  <path class="cat-tail" d="M172 150 C222 150 214 96 196 90" fill="none" stroke="#f0932b" stroke-width="16" stroke-linecap="round"/>
  <ellipse cx="120" cy="134" rx="62" ry="46" fill="#f0932b"/>
  <path d="M76 58 L72 14 L108 38 Z M164 58 L168 14 L132 38 Z" fill="#f0932b" stroke="#f0932b" stroke-width="6" stroke-linejoin="round"/>
  <path d="M80 44 L79 24 L96 36 Z M160 44 L161 24 L144 36 Z" fill="#ffbe9d"/>
  <circle cx="120" cy="72" r="46" fill="#f0932b"/>
  <path d="M108 28 l4 16 M120 26 v18 M132 28 l-4 16" stroke="#c9741a" stroke-width="5" stroke-linecap="round"/>
  <g class="cat-eyes" fill="#222">
    <ellipse cx="102" cy="68" rx="7" ry="10"/>
    <ellipse cx="138" cy="68" rx="7" ry="10"/>
  </g>
  <g fill="#fff"><circle cx="104" cy="64" r="2.5"/><circle cx="140" cy="64" r="2.5"/></g>
  <path d="M115 84 h10 l-5 6 Z" fill="#d35400"/>
  <path d="M120 90 q-6 9 -13 3 M120 90 q6 9 13 3" fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M90 84 L58 78 M90 92 L60 96 M150 84 L182 78 M150 92 L180 96" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M46 138 h148 l18 40 H28 Z" fill="#b8c0cc"/>
  <path d="M58 146 h124 M52 156 h136 M48 166 h144" stroke="#6e7681" stroke-width="5" stroke-dasharray="9 4"/>
  <rect x="28" y="178" width="184" height="10" rx="5" fill="#8b949e"/>
  <g fill="#ffd9a8" stroke="#c9741a" stroke-width="3">
    <ellipse class="cat-paw cat-paw-left" cx="88" cy="146" rx="18" ry="12"/>
    <ellipse class="cat-paw cat-paw-right" cx="152" cy="146" rx="18" ry="12"/>
  </g>
</svg>`;
  const body = (
    <div class="shorts-meme">
      <div class="shorts-cat" />
      <p class="shorts-cat-code" aria-hidden="true">
        git commit -m &quot;asdfjkl;;;&quot;
      </p>
    </div>
  ) as HTMLElement;
  (body.firstElementChild as HTMLElement).innerHTML = svg;

  return {
    title: 'Live footage',
    hook: 'me starting the project at 11:58pm',
    sticker: '⌨️',
    body,
  };
}
