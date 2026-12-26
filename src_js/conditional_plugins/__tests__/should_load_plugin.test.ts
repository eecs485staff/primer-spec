import { shouldLoadPlugin } from '../should_load_plugin';

const APRIL_FOOLS_PLUGINS = [
  'april_fools_shorts',
  'april_fools_star_wars',
  'april_fools_languages',
];

function pluginsLoadedOn(date: string): string[] {
  jest.setSystemTime(new Date(`${date}T12:00:00`));
  return APRIL_FOOLS_PLUGINS.filter(shouldLoadPlugin);
}

describe('April Fools jokes', () => {
  beforeAll(() => {
    jest.useFakeTimers();
    window.PrimerSpecConfig = {} as typeof window.PrimerSpecConfig;
  });
  afterAll(() => jest.useRealTimers());

  it.each([
    [2027, 'april_fools_shorts'],
    [2028, 'april_fools_star_wars'],
    [2029, 'april_fools_languages'],
    [2030, 'april_fools_shorts'],
  ])('shows one joke in %i: %s', (year, plugin) => {
    expect(pluginsLoadedOn(`${year}-04-01`)).toEqual([plugin]);
  });

  it('shows no joke outside of April Fools', () => {
    expect(pluginsLoadedOn('2027-03-28')).toEqual([]);
    expect(pluginsLoadedOn('2027-04-04')).toEqual([]);
  });

  it('shows Star Wars around May 4 every year', () => {
    expect(pluginsLoadedOn('2027-05-04')).toEqual(['april_fools_star_wars']);
    expect(pluginsLoadedOn('2029-05-04')).toEqual(['april_fools_star_wars']);
  });
});
