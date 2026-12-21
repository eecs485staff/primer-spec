import { SubthemeDefinitionType } from '../Subtheme';
import common_dark_theme_colors from './common_dark_theme_colors';

// Ember: warm paper with rust headings and coral links. Accents are Primer
// color primitives; the paper/ink neutrals are warm-tinted custom values.
const EMBER_PAPER_COLOR = '#fdfaf6';
const EMBER_PAPER_DARK_COLOR = '#f6efe6';
const EMBER_INK_COLOR = '#33291f';
const EMBER_MUTED_COLOR = '#5c4a3a';
const EMBER_SUBTLE_COLOR = '#6b5a49';
const EMBER_BORDER_COLOR = '#e6d9c8';
const EMBER_BORDER_STRONG_COLOR = '#d9c8b4';
const EMBER_HEADING_COLOR = '#762c00'; // orange-7
const EMBER_LINK_COLOR = '#9e2f1c'; // coral-6
// Code surfaces are white "cards" on the paper: the GitHub light Rouge palette
// (comments especially) only clears 4.5:1 on a near-white background.
const EMBER_CODE_BG_COLOR = '#fbf8f3'; // barely tinted; keeps code comments above 4.5:1

const EMBER_DARK_BG_COLOR = '#1c1814';
const EMBER_DARK_SURFACE_COLOR = '#25201b';
const EMBER_DARK_RAISED_COLOR = '#2f2922';
const EMBER_DARK_TEXT_COLOR = '#e6dccf';
const EMBER_DARK_MUTED_COLOR = '#c4b5a3';
const EMBER_DARK_SUBTLE_COLOR = '#a89a88';
const EMBER_DARK_BORDER_COLOR = '#3d342b';
const EMBER_DARK_BORDER_STRONG_COLOR = '#4d4339';
const EMBER_DARK_HEADING_COLOR = '#ffa657'; // dark orange-2
const EMBER_DARK_LINK_COLOR = '#f78166'; // dark coral-3

const ember_theme_vars: SubthemeDefinitionType = {
  light: {
    '--sidebar-bg-color': EMBER_PAPER_DARK_COLOR,
    '--sidebar-border-color': EMBER_BORDER_COLOR,
    '--sidebar-heading-text-color': EMBER_HEADING_COLOR,
    '--sidebar-heading-link-color': EMBER_LINK_COLOR,

    '--sidebar-toc-h1-link-color': EMBER_HEADING_COLOR,
    '--sidebar-toc-h1-border-color': EMBER_BORDER_STRONG_COLOR,
    '--sidebar-toc-h2-link-color': EMBER_INK_COLOR,

    '--sidebar-active-toc-section-bg-color': EMBER_LINK_COLOR,
    '--sidebar-active-toc-section-link-color': 'white',
    '--sidebar-active-toc-h1-section-link-color': 'white',
    '--sidebar-active-toc-h2-section-link-color': 'white',
    '--sidebar-toc-section-link-color': EMBER_MUTED_COLOR,
    '--sidebar-tt-active-text-color': 'white',

    '--sidebar-resize-handle': EMBER_BORDER_STRONG_COLOR,

    '--main-heading-text-color': EMBER_HEADING_COLOR,
    '--main-heading-link-color': EMBER_LINK_COLOR,
    '--main-link-color': EMBER_LINK_COLOR,
    '--hoverable-link-hover-color': '#c4432b', // coral-5
    '--main-header-border-bottom-color': EMBER_BORDER_COLOR,
    '--main-image-border-color': EMBER_BORDER_COLOR,

    '--tt-text-color': EMBER_INK_COLOR,
    '--tt-bg-color': 'rgba(118, 44, 0, 0.08)',
    '--tt-border-radius': '6px',
    '--main-bg-color': EMBER_PAPER_COLOR,
    '--main-text-color': EMBER_INK_COLOR,
    '--main-table-bg-color': EMBER_PAPER_COLOR,
    '--main-table-bg-contrast-color': EMBER_PAPER_DARK_COLOR,
    '--main-table-pre-bg-color': EMBER_CODE_BG_COLOR,
    '--main-table-pre-text-color': EMBER_INK_COLOR,
    '--main-table-pre-border': `1px solid ${EMBER_BORDER_COLOR}`,
    '--main-blockquote-text-color': EMBER_SUBTLE_COLOR,
    '--main-blockquote-text-border': EMBER_BORDER_COLOR,

    '--primer-spec-callout-neutral-bg-color': EMBER_PAPER_DARK_COLOR,
    '--primer-spec-callout-neutral-border-color': EMBER_BORDER_COLOR,

    '--code-block-default-color': EMBER_INK_COLOR,
    '--code-block-border-color': EMBER_BORDER_COLOR,
    '--code-block-header-bg-color': EMBER_PAPER_DARK_COLOR,
    '--code-block-bg-color': EMBER_CODE_BG_COLOR,
    '--code-block-line-number-color': '#7a6a58',
    '--code-block-button-color': EMBER_INK_COLOR,
    '--code-block-button-bg-color': EMBER_PAPER_DARK_COLOR,
    '--code-block-button-border-color': 'rgba(51, 41, 31, 0.15)',
    '--code-block-button-hover-bg-color': '#efe5d8',
    '--code-block-button-hover-border-color': 'rgba(51, 41, 31, 0.3)',

    '--tooltip-background-color': EMBER_INK_COLOR,
    '--tooltip-color': EMBER_PAPER_COLOR,
    '--kbd-border-color': EMBER_BORDER_STRONG_COLOR,

    rouge_theme: 'default',
  },
  dark: {
    ...common_dark_theme_colors,

    '--sidebar-bg-color': EMBER_DARK_SURFACE_COLOR,
    '--sidebar-border-color': EMBER_DARK_RAISED_COLOR,
    '--sidebar-heading-text-color': EMBER_DARK_HEADING_COLOR,
    '--sidebar-heading-link-color': EMBER_DARK_LINK_COLOR,

    '--sidebar-toc-h1-link-color': EMBER_DARK_HEADING_COLOR,
    '--sidebar-toc-h1-border-color': EMBER_DARK_BORDER_STRONG_COLOR,
    '--sidebar-toc-h2-link-color': EMBER_DARK_TEXT_COLOR,

    '--sidebar-active-toc-section-bg-color': EMBER_DARK_HEADING_COLOR,
    '--sidebar-active-toc-section-link-color': EMBER_DARK_BG_COLOR,
    '--sidebar-active-toc-h1-section-link-color': EMBER_DARK_BG_COLOR,
    '--sidebar-active-toc-h2-section-link-color': EMBER_DARK_BG_COLOR,
    '--sidebar-toc-section-link-color': EMBER_DARK_MUTED_COLOR,
    '--sidebar-tt-active-text-color': EMBER_DARK_BG_COLOR,

    '--sidebar-resize-handle': EMBER_DARK_BORDER_STRONG_COLOR,

    '--main-heading-text-color': EMBER_DARK_HEADING_COLOR,
    '--main-heading-link-color': EMBER_DARK_LINK_COLOR,
    '--main-link-color': EMBER_DARK_LINK_COLOR,
    '--hoverable-link-hover-color': '#ffc2b2', // dark coral-1
    '--main-header-border-bottom-color': EMBER_DARK_RAISED_COLOR,
    '--main-image-border-color': EMBER_DARK_RAISED_COLOR,

    '--tt-text-color': EMBER_DARK_TEXT_COLOR,
    '--tt-bg-color': 'rgba(255, 240, 220, 0.12)',
    '--main-bg-color': EMBER_DARK_BG_COLOR,
    '--main-text-color': EMBER_DARK_TEXT_COLOR,
    '--main-table-bg-color': EMBER_DARK_BG_COLOR,
    '--main-table-bg-contrast-color': EMBER_DARK_SURFACE_COLOR,
    '--main-table-pre-bg-color': EMBER_DARK_SURFACE_COLOR,
    '--main-table-pre-text-color': EMBER_DARK_TEXT_COLOR,
    '--main-table-pre-border': `1px solid ${EMBER_DARK_BORDER_COLOR}`,
    '--main-blockquote-text-color': EMBER_DARK_SUBTLE_COLOR,
    '--main-blockquote-text-border': EMBER_DARK_BORDER_COLOR,

    '--primer-spec-callout-neutral-bg-color': EMBER_DARK_SURFACE_COLOR,
    '--primer-spec-callout-neutral-text-color': EMBER_DARK_TEXT_COLOR,
    '--primer-spec-callout-neutral-border-color': EMBER_DARK_BORDER_COLOR,
    '--primer-spec-callout-info-text-color': EMBER_DARK_TEXT_COLOR,
    '--primer-spec-callout-warning-text-color': EMBER_DARK_TEXT_COLOR,
    '--primer-spec-callout-danger-text-color': EMBER_DARK_TEXT_COLOR,
    '--primer-spec-callout-success-text-color': EMBER_DARK_TEXT_COLOR,

    '--code-block-default-color': EMBER_DARK_TEXT_COLOR,
    '--code-block-border-color': EMBER_DARK_BORDER_COLOR,
    '--code-block-header-bg-color': EMBER_DARK_SURFACE_COLOR,
    '--code-block-bg-color': EMBER_DARK_BG_COLOR,
    '--code-block-line-number-color': EMBER_DARK_SUBTLE_COLOR,
    '--code-block-button-color': EMBER_DARK_TEXT_COLOR,
    '--code-block-button-bg-color': EMBER_DARK_RAISED_COLOR,
    '--code-block-button-border-color': 'rgba(255, 240, 220, 0.1)',
    '--code-block-button-hover-bg-color': EMBER_DARK_BORDER_COLOR,
    '--code-block-button-hover-border-color': '#8c7d6b',

    '--tooltip-background-color': EMBER_DARK_BORDER_STRONG_COLOR,
    '--tooltip-color': 'white',
    '--kbd-border-color': EMBER_DARK_BORDER_STRONG_COLOR,

    rouge_theme: 'github-dark',
  },
};

export default ember_theme_vars;
