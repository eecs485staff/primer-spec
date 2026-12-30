import { isTodayInRange, Month } from './utils/date_utils';
import { printEnablingURLToConsole } from './utils/print_enabling_url_to_console';

// A different April Fools joke each year, in this order, starting in 2027.
const APRIL_FOOLS_ROTATION = [
  'april_fools_shorts',
  'april_fools_star_wars',
  'april_fools_languages',
];

export function shouldLoadPlugin(pluginId: string): boolean {
  if (window.PrimerSpecConfig.disableJokes) {
    return false;
  }

  const forceEnableOption = pluginForceEnableOption(pluginId);
  if (forceEnableOption !== null) {
    return forceEnableOption;
  }

  switch (pluginId) {
    case 'halloween':
      // Console message if we are *just* past the Halloween-mode end-date.
      // From November 5 until November 15.
      if (
        isTodayInRange(
          { month: Month.NOVEMBER, date: 5 },
          { month: Month.NOVEMBER, date: 16 },
        )
      ) {
        printEnablingURLToConsole(
          pluginId,
          "🤫 Psst... It's well past halloween, but you can re-enable halloween mode by clicking this url:",
        );
      }

      return isTodayInRange(
        { month: Month.OCTOBER, date: 25 },
        { month: Month.NOVEMBER, date: 5 },
      );

    case 'april_fools_shorts':
      if (!isAprilFoolsJokeOfTheYear(pluginId)) {
        break;
      }
      printAprilFoolsURLIfJustPast(pluginId, 'Spec Shorts');
      return shouldShowAprilFoolsPlugin();

    case 'april_fools_languages':
      if (!isAprilFoolsJokeOfTheYear(pluginId)) {
        break;
      }
      printAprilFoolsURLIfJustPast(pluginId, 'Language');
      return shouldShowAprilFoolsPlugin();

    case 'april_fools_star_wars':
      // SPECIAL CASE: Enable the Star Wars joke every year around May 4
      if (
        isTodayInRange(
          { month: Month.MAY, date: 2 },
          { month: Month.MAY, date: 6 },
        )
      ) {
        return true;
      }
      if (!isAprilFoolsJokeOfTheYear(pluginId)) {
        break;
      }
      printAprilFoolsURLIfJustPast(pluginId, 'Star Wars');
      return shouldShowAprilFoolsPlugin();
  }
  return false;
}

function pluginForceEnableOption(pluginId: string): boolean | null {
  const match = window.location.search.match(
    new RegExp(`enable_${pluginId}=([0|1])`),
  );
  if (match) {
    return match[1] === '1';
  }
  return null;
}

function isAprilFoolsJokeOfTheYear(pluginId: string) {
  const { length } = APRIL_FOOLS_ROTATION;
  const yearsSince2027 = new Date().getFullYear() - 2027;
  const index = ((yearsSince2027 % length) + length) % length;
  return APRIL_FOOLS_ROTATION[index] === pluginId;
}

// Console message if we are *just* past the April Fools end-date.
// From April 4 until April 13.
function printAprilFoolsURLIfJustPast(pluginId: string, prankName: string) {
  if (
    isTodayInRange(
      { month: Month.APRIL, date: 4 },
      { month: Month.APRIL, date: 13 },
    )
  ) {
    printEnablingURLToConsole(
      pluginId,
      `🤫 Psst... It's well past April Fools, but you can re-enable the April Fools ${prankName} prank by clicking this url:`,
    );
  }
}

function shouldShowAprilFoolsPlugin() {
  return isTodayInRange(
    { month: Month.MARCH, date: 29 },
    { month: Month.APRIL, date: 4 },
  );
}
