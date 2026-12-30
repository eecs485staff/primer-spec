import AprilFoolsShortsPlugin from '../april_fools_shorts.plugin';

function click(selector: string) {
  document.querySelector<HTMLElement>(selector)!.click();
}

describe('Spec Shorts', () => {
  it('opens a feed of the spec, with the two interruptions', async () => {
    document.body.innerHTML = `
      <header class="primer-spec-topbar">
        <div id="primer-spec-settings-toggle">
          <span class="primer-spec-hoverable">
            <button><i class="fas fa-cog"></i></button>
          </span>
        </div>
      </header>
      <main id="primer-spec-preact-main-content">
        <h1 id="a">A</h1><p>one</p><h2 id="b">B</h2><p>two</p><h2 id="c">C</h2><p>three</p><h2 id="d">D</h2><p>four</p><h2 id="e">E</h2><p>five</p>
      </main>`;

    await AprilFoolsShortsPlugin();
    click('#primer-spec-april-fools-shorts-toggle button');
    click('#primer-spec-april-fools-shorts-popover .btn-primary');

    const titles = [...document.querySelectorAll('.shorts-title')].map(
      (title) => title.textContent?.trim(),
    );
    expect(titles).toEqual([
      'A',
      'B',
      'Don’t skip this one',
      'C',
      'D',
      'Live footage',
      'E',
    ]);

    click('.shorts-close');
    expect(document.querySelector('.shorts-card')).toBeNull();
  });
});
