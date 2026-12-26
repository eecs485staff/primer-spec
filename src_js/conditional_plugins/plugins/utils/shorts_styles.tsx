/** @jsx JSXDom.h */
import * as JSXDom from 'jsx-dom';

const STYLE_ID = 'primer-spec-april-fools-shorts-styles';

const STYLES = `
#primer-spec-april-fools-shorts {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #000;
  display: flex;
  justify-content: center;
}
#primer-spec-april-fools-shorts .shorts-scroller {
  width: 100%;
  max-width: 480px;
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-snap-type: y mandatory;
  outline: none;
}
#primer-spec-april-fools-shorts .shorts-card {
  height: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  padding: 16px 72px 16px 16px;
  position: relative;
  background: var(--main-bg-color);
  border-bottom: 1px solid var(--code-block-border-color);
}
#primer-spec-april-fools-shorts .shorts-header h2 {
  font-size: 20px;
  margin: 4px 0 0;
}
#primer-spec-april-fools-shorts .shorts-body {
  margin: auto 0;
  padding-top: 12px;
  max-height: 100%;
  min-height: 0;
  overflow: auto;
}
#primer-spec-april-fools-shorts .shorts-body img,
#primer-spec-april-fools-shorts .shorts-body svg {
  max-width: 100%;
  height: auto;
}
#primer-spec-april-fools-shorts .shorts-comment:not(:empty) {
  margin: 8px 0 0;
  font-weight: 600;
}
#primer-spec-april-fools-shorts .shorts-actions {
  position: absolute;
  right: 12px;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
#primer-spec-april-fools-shorts .shorts-actions button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 48px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
#primer-spec-april-fools-shorts .shorts-actions i {
  font-size: 24px;
}
#primer-spec-april-fools-shorts [aria-pressed="true"] .fa-heart {
  color: #e0245e;
}
#primer-spec-april-fools-shorts .shorts-close {
  position: absolute;
  top: 8px;
  right: max(8px, calc(50% - 232px));
  z-index: 1;
  width: 40px;
  height: 40px;
  border: 0;
  background: none;
  color: var(--main-text-color, #24292e);
  font-size: 22px;
  cursor: pointer;
}
#primer-spec-april-fools-shorts .shorts-nav {
  display: none;
  position: absolute;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  flex-direction: column;
  gap: 16px;
}
#primer-spec-april-fools-shorts .shorts-nav button {
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #24292e;
  font-size: 20px;
  cursor: pointer;
}
#primer-spec-april-fools-shorts .shorts-nav button:disabled {
  background: #6e7681;
  cursor: default;
}
/* Wide screens have room for arrows beside the cards. */
@media (min-width: 700px) {
  #primer-spec-april-fools-shorts .shorts-nav {
    display: flex;
  }
}
/* Without a mouse, a tooltip would stay up after a tap. */
@media (hover: none) {
  #primer-spec-april-fools-shorts .tooltipped::before,
  #primer-spec-april-fools-shorts .tooltipped::after {
    display: none !important;
  }
}
#primer-spec-april-fools-shorts .shorts-end {
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-left: 72px;
}
`;

export function insertShortsStylesOnce() {
  if (!document.getElementById(STYLE_ID)) {
    document.head.appendChild(<style id={STYLE_ID}>{STYLES}</style>);
  }
}
