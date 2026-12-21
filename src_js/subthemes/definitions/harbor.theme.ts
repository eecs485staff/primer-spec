import { SubthemeDefinitionType } from '../Subtheme';
import common_dark_theme_colors from './common_dark_theme_colors';

// Harbor: a navy sidebar with a maize active item, on a plain white page.
// All values are Primer color primitives.
const HARBOR_NAVY_COLOR = '#051d4d'; // dark blue-9
const HARBOR_SIDEBAR_ICON_COLOR = '#a5d6ff'; // blue-1 (light enough to stand
// out on the navy sidebar; --main-link-color is too dark there)
const HARBOR_MAIZE_COLOR = '#fae17d'; // yellow-1
const HARBOR_TEXT_COLOR = '#1f2328'; // Primer fg.default
const HARBOR_HEADING_COLOR = '#0a3069'; // blue-8
const HARBOR_LINK_COLOR = '#0969da'; // blue-5 (Primer accent.fg)
const HARBOR_SIDEBAR_TEXT_COLOR = '#b6e3ff'; // blue-1
const HARBOR_SIDEBAR_RULE_COLOR = '#0d419d'; // dark blue-7
const HARBOR_BORDER_COLOR = '#d1d9e0'; // neutral-6

const HARBOR_DARK_BG_COLOR = '#0d1117'; // dark neutral-1 (GitHub dark)
const HARBOR_DARK_NAVY_COLOR = '#0c2d6b'; // dark blue-8
const HARBOR_DARK_MAIZE_COLOR = '#f2cc60'; // dark yellow-1
const HARBOR_DARK_HEADING_COLOR = '#cae8ff'; // dark blue-0
const HARBOR_DARK_LINK_COLOR = '#58a6ff'; // dark blue-3 (Primer accent.fg)
const HARBOR_DARK_SIDEBAR_TEXT_COLOR = '#a5d6ff'; // dark blue-1
const HARBOR_DARK_SIDEBAR_RULE_COLOR = '#1158c7'; // dark blue-6

const harbor_theme_vars: SubthemeDefinitionType = {
  light: {
    '--sidebar-bg-color': HARBOR_NAVY_COLOR,
    '--sidebar-border-color': HARBOR_NAVY_COLOR,
    '--sidebar-heading-text-color': 'white',
    '--sidebar-heading-link-color': 'white',

    '--sidebar-toc-h1-link-color': 'white',
    '--sidebar-toc-h1-border-color': HARBOR_SIDEBAR_RULE_COLOR,
    '--sidebar-toc-h2-link-color': '#ddf4ff', // blue-0

    '--sidebar-active-toc-section-bg-color': HARBOR_MAIZE_COLOR,
    '--sidebar-active-toc-section-link-color': HARBOR_NAVY_COLOR,
    '--sidebar-active-toc-h1-section-link-color': HARBOR_NAVY_COLOR,
    '--sidebar-active-toc-h2-section-link-color': HARBOR_NAVY_COLOR,
    '--sidebar-toc-section-link-color': HARBOR_SIDEBAR_TEXT_COLOR,
    '--sidebar-tt-active-text-color': HARBOR_NAVY_COLOR,

    '--sidebar-resize-handle': HARBOR_SIDEBAR_RULE_COLOR,
    '--sidebar-icon-color': HARBOR_SIDEBAR_ICON_COLOR,

    '--main-heading-text-color': HARBOR_HEADING_COLOR,
    '--main-heading-link-color': HARBOR_LINK_COLOR,
    '--main-link-color': HARBOR_LINK_COLOR,
    '--hoverable-link-hover-color': '#218bff', // blue-4
    '--main-header-border-bottom-color': HARBOR_BORDER_COLOR,

    '--main-bg-color': 'white',
    '--main-text-color': HARBOR_TEXT_COLOR,
    '--main-table-pre-bg-color': '#f6f8fa', // neutral-1
    '--main-table-pre-text-color': HARBOR_TEXT_COLOR,
    '--tt-border-radius': '6px',

    '--tooltip-background-color': HARBOR_NAVY_COLOR,
    '--tooltip-color': 'white',
    '--kbd-border-color': HARBOR_BORDER_COLOR,

    rouge_theme: 'default',
  },
  dark: {
    ...common_dark_theme_colors,

    '--sidebar-bg-color': HARBOR_DARK_NAVY_COLOR,
    '--sidebar-border-color': HARBOR_DARK_NAVY_COLOR,
    '--sidebar-heading-text-color': 'white',
    '--sidebar-heading-link-color': 'white',

    '--sidebar-toc-h1-link-color': 'white',
    '--sidebar-toc-h1-border-color': HARBOR_DARK_SIDEBAR_RULE_COLOR,
    '--sidebar-toc-h2-link-color': HARBOR_DARK_HEADING_COLOR,

    '--sidebar-active-toc-section-bg-color': HARBOR_DARK_MAIZE_COLOR,
    '--sidebar-active-toc-section-link-color': HARBOR_DARK_NAVY_COLOR,
    '--sidebar-active-toc-h1-section-link-color': HARBOR_DARK_NAVY_COLOR,
    '--sidebar-active-toc-h2-section-link-color': HARBOR_DARK_NAVY_COLOR,
    '--sidebar-toc-section-link-color': HARBOR_DARK_SIDEBAR_TEXT_COLOR,
    '--sidebar-tt-active-text-color': HARBOR_DARK_NAVY_COLOR,

    '--sidebar-resize-handle': HARBOR_DARK_SIDEBAR_RULE_COLOR,
    '--sidebar-icon-color': HARBOR_SIDEBAR_ICON_COLOR,

    '--main-heading-text-color': HARBOR_DARK_HEADING_COLOR,
    '--main-heading-link-color': HARBOR_DARK_LINK_COLOR,
    '--main-link-color': HARBOR_DARK_LINK_COLOR,
    '--hoverable-link-hover-color': HARBOR_DARK_SIDEBAR_TEXT_COLOR,

    '--main-bg-color': HARBOR_DARK_BG_COLOR,

    '--tooltip-background-color': HARBOR_DARK_NAVY_COLOR,
    '--tooltip-color': 'white',

    rouge_theme: 'github-dark',
  },
};

export default harbor_theme_vars;
