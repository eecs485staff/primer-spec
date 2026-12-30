/** @jsx JSXDom.h */
import * as JSXDom from 'jsx-dom';
import { insertPopoverDarkModeStylesOnce } from './utils/popover_dark_mode_styles';
import { createKeyboardCat, createRickroll, Meme } from './utils/shorts_memes';
import { playShortsMusic } from './utils/shorts_music';
import { insertShortsStylesOnce } from './utils/shorts_styles';
import { splitIntoShorts } from './utils/split_into_shorts';

const TOGGLE_ID = 'primer-spec-april-fools-shorts-toggle';
const POPOVER_ID = 'primer-spec-april-fools-shorts-popover';
const FEED_ID = 'primer-spec-april-fools-shorts';

type CardContent = Omit<Meme, 'onVisibilityChange'> & {
  /** The ID to jump to in the spec, for cards that come from it. */
  anchor?: string;
};

// Our own "short video" icon: a play button in an upright frame.
const SHORTS_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    stroke-width="2.25"
    stroke-linejoin="round"
    style="vertical-align: -0.125em"
    aria-hidden="true"
  >
    <rect x="3.5" y="1.5" width="17" height="21" rx="5" />
    <path d="M10 8.5v7l5.5-3.5z" fill="currentColor" />
  </svg>
) as Element;

const TOOLTIP_CLASSES = ['tooltipped', 'tooltipped-no-delay'];

const COMMENTS = [
  'first!',
  'is this on the exam?',
  'wait, go back',
  'tried this. did not work',
  'part 2??',
  'me reading this the night before',
  'anyone else here at 3am',
];

// Clickbait for the captions, and a sticker to go with each.
const HOOKS = [
  ['me pretending i already read this', '👀'],
  ['you said you’d start early', '⏰'],
  ['why is there so much text', '🫠'],
  ['skipped this the first time. big mistake', '😬'],
  ['my code does not do this', '🔥'],
  ['reading this with one eye open', '😳'],
  ['saving this to never open again', '📌'],
];
// Number of color schemes in the styles.
const THEME_COUNT = 6;

export default async function AprilFoolsShortsPlugin(): Promise<void> {
  insertPopoverDarkModeStylesOnce();
  insertToggleIfNeeded();
}

function insertToggleIfNeeded() {
  if (document.getElementById(TOGGLE_ID) != null) {
    return;
  }
  const settingsToggle = document.querySelector('#primer-spec-settings-toggle');
  const settingsButton = settingsToggle?.querySelector(
    '.primer-spec-hoverable',
  );
  if (!settingsToggle || !settingsButton) {
    console.warn(
      'Primer Spec: April Fools Shorts joke: Could not find the settings toggle button',
    );
    return;
  }

  const toggle = settingsButton.cloneNode(true) as HTMLElement;
  toggle.id = TOGGLE_ID;
  toggle.style.paddingRight = '1em';
  toggle.querySelector('i.fa-cog')?.replaceWith(SHORTS_ICON);
  settingsToggle.prepend(toggle);

  const button = toggle.querySelector('button');
  button?.setAttribute('aria-label', 'Spec Shorts');
  button?.classList.add(...TOOLTIP_CLASSES, 'tooltipped-w');
  button?.addEventListener('click', togglePopover);
}

function togglePopover() {
  const existingPopover = document.getElementById(POPOVER_ID);
  if (existingPopover) {
    existingPopover.remove();
    return;
  }

  document.querySelector('header.primer-spec-topbar')?.appendChild(
    <div
      id={POPOVER_ID}
      class="Popover position-absolute"
      style="right: 8em; pointer-events: auto;"
    >
      <div class="Popover-message Popover-message--right-top p-4 mr-2 Box color-shadow-large">
        <button
          class="btn-link position-absolute primer-spec-hoverable"
          style="top: 0.25em; right: 0.5em; font-size: 20px;"
          aria-label="Close"
          onClick={togglePopover}
        >
          <i class="fas fa-times" />
        </button>
        <h4 class="mb-2">April Fools!</h4>
        <p>The whole spec, one short card at a time.</p>
        <button
          class="btn btn-primary"
          onClick={() => {
            togglePopover();
            openShorts();
          }}
        >
          Watch Spec Shorts
        </button>
      </div>
    </div>,
  );
}

function openShorts() {
  const content = document.querySelector('#primer-spec-preact-main-content');
  if (!content || document.getElementById(FEED_ID)) {
    return;
  }
  insertShortsStylesOnce();

  const returnFocusTo = document.activeElement as HTMLElement | null;
  const previousOverflow = document.documentElement.style.overflow;

  let musicWanted = false;
  let videoOnScreen = false;
  let stopMusic: null | (() => void) = null;
  const updateMusic = () => {
    const shouldPlay = musicWanted && !videoOnScreen;
    if (shouldPlay && !stopMusic) {
      stopMusic = playShortsMusic();
    } else if (!shouldPlay && stopMusic) {
      stopMusic();
      stopMusic = null;
    }
  };
  const toggleMusic = (button: HTMLButtonElement) => {
    musicWanted = !musicWanted;
    updateMusic();
    button.setAttribute('aria-label', musicWanted ? 'Mute' : 'Play music');
    button.replaceChildren(
      <i class={musicWanted ? 'fas fa-volume-up' : 'fas fa-volume-mute'} />,
    );
  };

  const close = (anchor?: string | null) => {
    observer?.disconnect();
    rickroll.onVisibilityChange?.(false);
    stopMusic?.();
    feed.remove();
    document.documentElement.style.overflow = previousOverflow;
    document.removeEventListener('keydown', handleKeyDown);
    if (anchor) {
      document.getElementById(anchor)?.scrollIntoView();
    } else {
      returnFocusTo?.focus();
    }
  };

  // The spec's cards, with a couple of interruptions.
  const rickroll = createRickroll();
  const contents: CardContent[] = splitIntoShorts(content).map((short, i) => {
    const [hook, sticker] = HOOKS[i % HOOKS.length];
    return {
      title: short.heading || document.title,
      hook,
      sticker,
      anchor: short.anchor,
      body: (
        <div class="shorts-body markdown-body">
          {short.blocks.map(copyBlock)}
        </div>
      ) as HTMLElement,
    };
  });
  contents.splice(Math.ceil(contents.length / 2), 0, rickroll);
  contents.push(createKeyboardCat());
  const cards = contents.map(
    (card, i) => renderCard(card, i, contents.length, close) as HTMLElement,
  );
  const rickrollCard = cards[contents.indexOf(rickroll)];

  const feed = (
    <div
      id={FEED_ID}
      class="no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Spec Shorts"
    >
      <button
        class="shorts-close tooltipped tooltipped-no-delay tooltipped-w"
        aria-label="Close (Esc)"
      >
        <i class="fas fa-times" />
      </button>
      <button
        class="shorts-music tooltipped tooltipped-no-delay tooltipped-s"
        aria-label="Play music"
        onClick={(event) =>
          toggleMusic(event.currentTarget as HTMLButtonElement)
        }
      >
        <i class="fas fa-volume-mute" />
      </button>
      <div
        class="shorts-progress"
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <div class="shorts-progress-fill">
          <span aria-hidden="true">🎓</span>
        </div>
      </div>
      <div class="shorts-nav">
        <button
          class="shorts-previous tooltipped tooltipped-no-delay tooltipped-w"
          aria-label="Previous (↑)"
          disabled
          onClick={() => advance(-1)}
        >
          <i class="fas fa-chevron-up" />
        </button>
        <button
          class="shorts-next tooltipped tooltipped-no-delay tooltipped-w"
          aria-label="Next (↓)"
          onClick={() => advance(1)}
        >
          <i class="fas fa-chevron-down" />
        </button>
      </div>
      <div class="shorts-scroller" tabIndex={-1}>
        {cards}
        <section class="shorts-card shorts-end">
          <div class="shorts-frame shorts-theme-0">
            <h2>You’re all caught up 🎉</h2>
            <p>Now go read the actual spec.</p>
            <button class="btn" onClick={() => close()}>
              Back to the spec
            </button>
          </div>
        </section>
      </div>
    </div>
  ) as HTMLElement;

  const scroller = feed.querySelector('.shorts-scroller') as HTMLElement;
  const advance = (direction: number) => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    scroller.scrollBy({
      top: direction * scroller.clientHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };
  const previous = feed.querySelector('.shorts-previous') as HTMLButtonElement;
  const next = feed.querySelector('.shorts-next') as HTMLButtonElement;
  scroller.addEventListener('scroll', () => {
    const { scrollTop, clientHeight, scrollHeight } = scroller;
    previous.disabled = scrollTop <= 1;
    next.disabled = scrollTop + clientHeight >= scrollHeight - 1;
    updateProgress();
  });
  const progress = feed.querySelector('.shorts-progress') as HTMLElement;
  const updateProgress = () => {
    const { scrollTop, clientHeight, scrollHeight } = scroller;
    const scrollable = scrollHeight - clientHeight;
    const percent =
      scrollable > 0 ? Math.round((100 * scrollTop) / scrollable) : 0;
    progress.setAttribute('aria-valuenow', String(percent));
    progress.style.setProperty('--shorts-progress', `${percent}%`);
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      close();
      return;
    }
    const onButton = (event.target as HTMLElement | null)?.closest('button');
    let direction = 0;
    if (['ArrowDown', 'PageDown', 'j'].includes(event.key)) {
      direction = 1;
    } else if (['ArrowUp', 'PageUp', 'k'].includes(event.key)) {
      direction = -1;
    } else if (event.key === ' ' && !onButton) {
      direction = event.shiftKey ? -1 : 1;
    }
    if (direction !== 0) {
      event.preventDefault();
      advance(direction);
    }
  };

  feed.querySelector('.shorts-close')?.addEventListener('click', () => close());
  document.addEventListener('keydown', handleKeyDown);
  document.documentElement.style.overflow = 'hidden';
  document.body.appendChild(feed);
  const observer = watchCardsInView(scroller, (card, visible) => {
    if (card === rickrollCard) {
      videoOnScreen = visible;
      rickroll.onVisibilityChange?.(visible);
      updateMusic();
    }
  });
  scroller.focus();
}

/** Mark the card on screen, so that its content pops in. */
function watchCardsInView(
  scroller: HTMLElement,
  onChange: (card: Element, visible: boolean) => void,
): IntersectionObserver | null {
  if (typeof window.IntersectionObserver !== 'function') {
    return null;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        // An entry can report a sliver of a card as intersecting.
        const visible = entry.intersectionRatio >= 0.6;
        entry.target.classList.toggle('is-active', visible);
        onChange(entry.target, visible);
      }),
    { root: scroller, threshold: 0.6 },
  );
  for (const card of scroller.children) {
    observer.observe(card);
  }
  return observer;
}

function renderCard(
  card: CardContent,
  index: number,
  total: number,
  close: (anchor?: string | null) => void,
) {
  // Made-up, but the same every time.
  let likes = ((index + 3) * 7919) % 9000;
  const likeCount = <span>{formatCount(likes)}</span>;
  const comment = <p class="shorts-comment" role="status" />;

  return (
    <section class="shorts-card" aria-label={`${index + 1} of ${total}`}>
      <div class={`shorts-frame shorts-theme-${index % THEME_COUNT}`}>
        <h2 class="shorts-title">
          <span>{card.title}</span>
        </h2>
        <div class="shorts-middle">{card.body}</div>
        <div class="shorts-caption">
          <strong>@the.spec</strong> {card.hook}
          {comment}
        </div>
        <span class="shorts-sticker" aria-hidden="true">
          {card.sticker}
        </span>
      </div>
      <div class="shorts-actions">
        <button
          class="tooltipped tooltipped-no-delay tooltipped-w"
          aria-label="Like"
          aria-pressed="false"
          onClick={(event) => {
            const button = event.currentTarget as HTMLButtonElement;
            const liked = button.getAttribute('aria-pressed') !== 'true';
            button.setAttribute('aria-pressed', String(liked));
            likes += liked ? 1 : -1;
            likeCount.textContent = formatCount(likes);
          }}
        >
          <i class="fas fa-heart" />
          {likeCount}
        </button>
        <button
          class="tooltipped tooltipped-no-delay tooltipped-w"
          aria-label="Comments"
          onClick={() => {
            comment.textContent = `💬 ${COMMENTS[index % COMMENTS.length]}`;
          }}
        >
          <i class="fas fa-comment" />
          <span>{(index % 40) + 2}</span>
        </button>
        {card.anchor == null ? null : (
          <button
            class="tooltipped tooltipped-no-delay tooltipped-w"
            aria-label="Show in spec"
            onClick={() => close(card.anchor)}
          >
            <i class="fas fa-book-open" />
            <span>Spec</span>
          </button>
        )}
      </div>
    </section>
  );
}

function copyBlock(block: HTMLElement): HTMLElement {
  const copy = block.cloneNode(true) as HTMLElement;
  // IDs must stay unique in the page. Diagrams are the exception: their styles
  // are tied to their IDs.
  for (const el of [copy, ...copy.querySelectorAll('[id]')]) {
    if (!el.closest('svg')) {
      el.removeAttribute('id');
    }
  }
  // Buttons on the page (like "Copy") don't work in a copy.
  copy.querySelectorAll('button, a.anchorjs-link').forEach((el) => el.remove());
  return copy;
}

function formatCount(count: number): string {
  return count < 1000 ? `${count}` : `${(count / 1000).toFixed(1)}K`;
}
