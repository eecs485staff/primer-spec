import { SubthemeDefinitionType } from '../Subtheme';
import common_dark_theme_colors from './common_dark_theme_colors';

// Slate: neutral Primer greys with a single purple accent (Bella-like
// restraint). All values are Primer color primitives.
const SLATE_TEXT_COLOR = '#1f2328'; // Primer fg.default
const SLATE_HEADING_COLOR = '#25292e'; // neutral-12
const SLATE_SIDEBAR_BG_COLOR = '#f6f8fa'; // neutral-1
const SLATE_SIDEBAR_TEXT_COLOR = '#59636e'; // neutral-9
const SLATE_BORDER_COLOR = '#d1d9e0'; // neutral-6
const SLATE_LINK_COLOR = '#6639ba'; // purple-6
const SLATE_ACCENT_COLOR = '#8250df'; // purple-5

const SLATE_DARK_BG_COLOR = '#0d1117'; // dark neutral-1 (GitHub dark)
const SLATE_DARK_SIDEBAR_BG_COLOR = '#151b23'; // dark neutral-2
const SLATE_DARK_HEADING_COLOR = '#f0f6fc'; // dark neutral-12
const SLATE_DARK_SIDEBAR_TEXT_COLOR = '#9198a1'; // dark neutral-9
const SLATE_DARK_BORDER_COLOR = '#3d444d'; // dark neutral-7
const SLATE_DARK_LINK_COLOR = '#d2a8ff'; // dark purple-2
const SLATE_DARK_ACCENT_COLOR = '#8957e5'; // dark purple-5

const slate_theme_vars: SubthemeDefinitionType = {
  light: {
    '--sidebar-bg-color': SLATE_SIDEBAR_BG_COLOR,
    '--sidebar-border-color': SLATE_BORDER_COLOR,
    '--sidebar-heading-text-color': SLATE_HEADING_COLOR,
    '--sidebar-heading-link-color': SLATE_LINK_COLOR,

    '--sidebar-toc-h1-link-color': SLATE_HEADING_COLOR,
    '--sidebar-toc-h1-border-color': SLATE_BORDER_COLOR,
    '--sidebar-toc-h2-link-color': '#393f46', // neutral-11

    '--sidebar-active-toc-section-bg-color': SLATE_ACCENT_COLOR,
    '--sidebar-active-toc-section-link-color': 'white',
    '--sidebar-active-toc-h1-section-link-color': 'white',
    '--sidebar-active-toc-h2-section-link-color': 'white',
    '--sidebar-toc-section-link-color': SLATE_SIDEBAR_TEXT_COLOR,
    '--sidebar-tt-active-text-color': 'white',

    '--sidebar-resize-handle': SLATE_BORDER_COLOR,

    '--main-heading-text-color': SLATE_HEADING_COLOR,
    '--main-heading-link-color': SLATE_LINK_COLOR,
    '--main-link-color': SLATE_LINK_COLOR,
    '--hoverable-link-hover-color': SLATE_ACCENT_COLOR,
    '--main-header-border-bottom-color': SLATE_BORDER_COLOR,

    '--main-bg-color': 'white',
    '--main-text-color': SLATE_TEXT_COLOR,
    '--main-table-pre-bg-color': SLATE_SIDEBAR_BG_COLOR,
    '--main-table-pre-text-color': SLATE_TEXT_COLOR,
    '--tt-border-radius': '6px',

    '--kbd-border-color': SLATE_BORDER_COLOR,

    rouge_theme: 'default',
  },
  dark: {
    ...common_dark_theme_colors,

    '--sidebar-bg-color': SLATE_DARK_SIDEBAR_BG_COLOR,
    '--sidebar-border-color': '#262c36', // dark neutral-4
    '--sidebar-heading-text-color': SLATE_DARK_HEADING_COLOR,
    '--sidebar-heading-link-color': SLATE_DARK_LINK_COLOR,

    '--sidebar-toc-h1-link-color': SLATE_DARK_HEADING_COLOR,
    '--sidebar-toc-h1-border-color': SLATE_DARK_BORDER_COLOR,
    '--sidebar-toc-h2-link-color': '#d1d7e0', // dark neutral-11

    '--sidebar-active-toc-section-bg-color': SLATE_DARK_ACCENT_COLOR,
    '--sidebar-active-toc-section-link-color': 'white',
    '--sidebar-active-toc-h1-section-link-color': 'white',
    '--sidebar-active-toc-h2-section-link-color': 'white',
    '--sidebar-toc-section-link-color': SLATE_DARK_SIDEBAR_TEXT_COLOR,
    '--sidebar-tt-active-text-color': 'white',

    '--sidebar-resize-handle': SLATE_DARK_BORDER_COLOR,

    '--main-heading-text-color': SLATE_DARK_HEADING_COLOR,
    '--main-heading-link-color': SLATE_DARK_LINK_COLOR,
    '--main-link-color': SLATE_DARK_LINK_COLOR,
    '--hoverable-link-hover-color': '#e2c5ff', // dark purple-1

    '--main-bg-color': SLATE_DARK_BG_COLOR,

    '--kbd-border-color': SLATE_DARK_BORDER_COLOR,

    rouge_theme: 'github-dark',
  },
};

export default slate_theme_vars;
