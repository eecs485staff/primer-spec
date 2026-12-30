import { h } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import { clsx } from 'clsx';
import IconType from './common/IconType';
import InlineButton, { InlineLinkButton } from './common/InlineButton';
import Config from '../Config';
import { recordTelemetryEvent } from '../utils/telemetrySession';

// NOTE: If you change the class names or IDs in this file, don't forget to
// also fix the Conditional Plugin jokes like Halloween and April Fools!
const SETTINGS_TOGGLE_ID = 'primer-spec-settings-toggle';
const TOPBAR_BUTTON_CLASSNAME = 'primer-spec-topbar-button';

type PropsType = {
  isSmallScreen: boolean;
  showSidebarToggle: boolean;
  showSettingsToggle: boolean;
  /** Mark the settings toggle with a sparkle (new themes are available). */
  showSettingsSparkle?: boolean;
  sidebarShown: boolean;
  settingsShown: boolean;
  onActiveSectionOffsetChange: (height: number) => void;
  onToggleSidebar: () => void;
  onToggleSettings: () => void;
};

export default function Topbar(props: PropsType): h.JSX.Element {
  const topbarRef = useRef<HTMLDivElement>(null);
  const { isSmallScreen, onActiveSectionOffsetChange } = props;
  useLayoutEffect(() => {
    if (!isSmallScreen) {
      // On wide screens, the Topbar is transparent, so its effective height is
      // 0.
      onActiveSectionOffsetChange(20);
    } else if (topbarRef.current) {
      // On small screens, the Topbar is opaque, so we should find its true
      // height.
      onActiveSectionOffsetChange(
        topbarRef.current.getBoundingClientRect().height,
      );
    }
  }, [isSmallScreen, onActiveSectionOffsetChange]);

  let sidebar_toggle = null;
  if (props.showSidebarToggle) {
    sidebar_toggle = props.sidebarShown ? null : (
      <div class={`primer-spec-topbar-button primer-spec-float-left`}>
        <InlineButton
          icon={IconType.SIDEBAR}
          onClick={props.onToggleSidebar}
          ariaLabel={'Open navigation pane'}
          tooltip="e"
        />
      </div>
    );
  }

  let downloadPdfButton = null;
  if (
    Config.PDF_PATH != null &&
    (!props.isSmallScreen || (props.isSmallScreen && props.settingsShown))
  ) {
    const href = Config.SITE_QUALIFIED_BASE_URL + Config.PDF_PATH;
    downloadPdfButton = (
      <div class={TOPBAR_BUTTON_CLASSNAME}>
        <InlineLinkButton
          icon={IconType.DOWNLOAD}
          href={href}
          download
          onActivate={() => recordTelemetryEvent('pdf:click')}
          ariaLabel="Download this page as a PDF file"
        />
      </div>
    );
  }

  let settings_toggle = null;
  if (props.showSettingsToggle) {
    settings_toggle = (
      <div id={SETTINGS_TOGGLE_ID} class={TOPBAR_BUTTON_CLASSNAME}>
        <InlineButton
          icon={props.settingsShown ? IconType.CLOSE : IconType.SETTINGS}
          // The gear and close icons have different widths; keep the toggle
          // from changing size so the buttons beside it (and the cursor)
          // stay put when settings open and close.
          fixedWidthIcon
          tooltip="w"
          onClick={props.onToggleSettings}
          sparkle={props.showSettingsSparkle && !props.settingsShown}
          ariaLabel={
            props.settingsShown
              ? 'Close settings pane'
              : props.showSettingsSparkle
                ? 'Open settings pane (new color themes available)'
                : 'Open settings pane'
          }
        />
      </div>
    );
  }

  return (
    <header
      ref={topbarRef}
      class={clsx(
        'primer-spec-topbar',
        'position-fixed',
        'width-full',
        'top-0',
        'left-0',
        'py-2',
        'no-print',
        {
          'primer-spec-topbar-mobile': props.isSmallScreen,
          'primer-spec-topbar-settings-shown': props.settingsShown,
        },
      )}
    >
      {sidebar_toggle}
      <div class="primer-spec-float-right">
        {downloadPdfButton}
        {settings_toggle}
      </div>
    </header>
  );
}
