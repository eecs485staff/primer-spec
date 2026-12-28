/** @jsx JSXDom.h */
import * as JSXDom from 'jsx-dom';

const STYLE_ID = 'primer-spec-april-fools-shorts-styles';

const FEED = '#primer-spec-april-fools-shorts';

// Gradients behind the cards, dark enough for white text.
const THEMES = [
  '#7b2ff7, #f107a3',
  '#0061ff, #00a6a6',
  '#e8410c, #b0005e',
  '#11706a, #1f8a3b',
  '#41108f, #0a56c2',
  '#c31432, #240b36',
];

const STYLES = `
${FEED} {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #000;
  color: #fff;
}
${FEED} .shorts-scroller {
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-snap-type: y mandatory;
  outline: none;
}
${FEED} .shorts-card {
  height: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  position: relative;
}
${FEED} .shorts-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: 60px 12px 16px;
}
${THEMES.map(
  (colors, i) =>
    `${FEED} .shorts-theme-${i} { background: linear-gradient(160deg, ${colors}); }`,
).join('\n')}
${FEED} .shorts-title {
  margin: 0 0 12px;
  padding: 0 44px;
  overflow-wrap: anywhere;
  text-align: center;
  font: 30px/1.3 Impact, "Arial Narrow Bold", "Arial Black", sans-serif;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  text-shadow: 3px 3px 0 #000;
  transform: rotate(-2deg);
}
${FEED} .shorts-middle {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
${FEED} .shorts-body {
  min-height: 0;
  overflow: auto;
  padding: 16px 44px 16px 16px;
  border-radius: 16px;
  font-size: 17px;
  color: var(--main-text-color, #24292e);
  background: var(--main-bg-color, #fff);
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.35);
  transform: rotate(0.8deg);
}
${FEED} .shorts-card:nth-child(even) .shorts-body {
  transform: rotate(-0.8deg);
}
${FEED} .shorts-body > :last-child {
  margin-bottom: 0;
}
${FEED} .shorts-body img,
${FEED} .shorts-body svg {
  max-width: 100%;
  height: auto;
}
${FEED} .shorts-body img {
  border: 6px solid #fff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
  transform: rotate(-3deg);
}
${FEED} .shorts-meme {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}
${FEED} .shorts-video {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  background: #000;
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.35);
}
${FEED} .shorts-video iframe {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 12px;
}
${FEED} .shorts-sound {
  font-size: 18px;
}
${FEED} .shorts-cat {
  width: min(100%, 320px);
}
${FEED} .shorts-cat-code {
  margin: 0;
  padding: 6px 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.65);
  font-family: monospace;
}
${FEED} .shorts-caption {
  min-height: 52px;
  padding: 12px 64px 0 4px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}
${FEED} .shorts-comment:not(:empty) {
  margin: 4px 0 0;
}
${FEED} .shorts-sticker {
  position: absolute;
  top: 56px;
  right: 8px;
  font-size: 40px;
  transform: rotate(14deg);
  pointer-events: none;
}
${FEED} .shorts-actions {
  position: absolute;
  right: 8px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
${FEED} .shorts-actions button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 52px;
  padding: 0;
  border: 0;
  background: none;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  text-shadow: 0 1px 3px #000;
  cursor: pointer;
}
${FEED} .shorts-actions i {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.65);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
  font-size: 20px;
  text-shadow: none;
}
${FEED} .shorts-actions span {
  padding: 0 6px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.65);
}
${FEED} [aria-pressed="true"] .fa-heart {
  color: #ff3b6b;
}
${FEED} .shorts-close,
${FEED} .shorts-music {
  position: absolute;
  top: 14px;
  z-index: 1;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 18px;
  cursor: pointer;
}
${FEED} .shorts-close {
  right: 10px;
}
${FEED} .shorts-music {
  left: 10px;
}
${FEED} .shorts-progress {
  position: absolute;
  top: 6px;
  left: 10px;
  right: 10px;
  z-index: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
}
${FEED} .shorts-progress-fill {
  position: relative;
  width: var(--shorts-progress, 0%);
  height: 100%;
  background: #ff3b6b;
}
${FEED} .shorts-progress-fill span {
  position: absolute;
  right: -10px;
  top: -6px;
  font-size: 13px;
  line-height: 16px;
}
${FEED} .shorts-nav {
  display: none;
  position: absolute;
  right: 24px;
  top: 50%;
  z-index: 1;
  transform: translateY(-50%);
  flex-direction: column;
  gap: 16px;
}
${FEED} .shorts-nav button {
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #24292e;
  font-size: 20px;
  cursor: pointer;
}
${FEED} .shorts-nav button:disabled {
  background: #6e7681;
  cursor: default;
}
${FEED} .shorts-end .shorts-frame {
  align-items: center;
  justify-content: center;
  text-align: center;
}
/* Wide screens: the buttons sit beside the card, and there's room for arrows. */
@media (min-width: 700px) {
  ${FEED} .shorts-card {
    padding: 14px 0;
  }
  ${FEED} .shorts-frame {
    width: min(480px, calc(100% - 240px));
    border-radius: 16px;
  }
  ${FEED} .shorts-actions {
    position: static;
    margin-left: 16px;
  }
  ${FEED} .shorts-end .shorts-frame {
    margin-right: 68px;
  }
  ${FEED} .shorts-body {
    padding-right: 16px;
  }
  ${FEED} .shorts-caption {
    padding-right: 4px;
  }
  ${FEED} .shorts-close,
  ${FEED} .shorts-music {
    top: 20px;
  }
  ${FEED} .shorts-close {
    right: 20px;
  }
  ${FEED} .shorts-music {
    left: 20px;
  }
  ${FEED} .shorts-nav {
    display: flex;
  }
}
@media (prefers-reduced-motion: no-preference) {
  ${FEED} .is-active .shorts-middle {
    animation: shorts-pop 0.35s ease-out;
  }
  ${FEED} .is-active .shorts-sticker {
    animation: shorts-wiggle 1.2s ease-in-out infinite alternate;
  }
}
@media (prefers-reduced-motion: no-preference) {
  ${FEED} .cat-paw {
    animation: shorts-type 0.24s ease-in-out infinite alternate;
  }
  ${FEED} .cat-paw-right {
    animation-delay: -0.24s;
  }
  ${FEED} .cat-tail {
    transform-origin: 172px 150px;
    animation: shorts-swish 1.4s ease-in-out infinite alternate;
  }
  ${FEED} .cat-eyes {
    transform-origin: 120px 68px;
    animation: shorts-blink 3s infinite;
  }
}
@keyframes shorts-type {
  to {
    transform: translateY(9px);
  }
}
@keyframes shorts-swish {
  to {
    transform: rotate(16deg);
  }
}
@keyframes shorts-blink {
  94% {
    transform: scaleY(1);
  }
  97% {
    transform: scaleY(0.1);
  }
}
@keyframes shorts-pop {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  60% {
    transform: scale(1.03);
  }
}
@keyframes shorts-wiggle {
  to {
    transform: rotate(-14deg) scale(1.2);
  }
}
/* Without a mouse, a tooltip would stay up after a tap. */
@media (hover: none) {
  ${FEED} .tooltipped::before,
  ${FEED} .tooltipped::after {
    display: none !important;
  }
}
`;

export function insertShortsStylesOnce() {
  if (!document.getElementById(STYLE_ID)) {
    document.head.appendChild(<style id={STYLE_ID}>{STYLES}</style>);
  }
}
