import { splitIntoShorts } from '../utils/split_into_shorts';

function split(html: string) {
  const content = document.createElement('main');
  content.innerHTML = html;
  document.body.replaceChildren(content);
  return splitIntoShorts(content).map(({ heading, anchor, blocks }) => ({
    heading,
    anchor,
    blocks: blocks.map((block) => block.tagName),
  }));
}

const LONG_TEXT = 'word '.repeat(90);

describe('splitIntoShorts', () => {
  it('starts a new card at each heading', () => {
    expect(
      split('<h1 id="a">A</h1><p>one</p><h2 id="b">B</h2><p>two</p>'),
    ).toEqual([
      { heading: 'A', anchor: 'a', blocks: ['P'] },
      { heading: 'B', anchor: 'b', blocks: ['P'] },
    ]);
  });

  it('splits long sections', () => {
    expect(split(`<p>${LONG_TEXT}</p><p>two</p>`)).toHaveLength(2);
  });

  it('keeps a short lead-in with a large block', () => {
    expect(split('<p>Run:</p><pre>ls</pre><p>Done.</p>')).toEqual([
      { heading: '', anchor: '', blocks: ['P', 'PRE'] },
      { heading: '', anchor: '', blocks: ['P'] },
    ]);
  });

  it('looks inside wrappers around sections', () => {
    expect(split('<div><h2 id="a">A</h2><p>one</p></div>')).toEqual([
      { heading: 'A', anchor: 'a', blocks: ['P'] },
    ]);
  });

  it('skips hidden elements', () => {
    expect(split('<pre style="display: none">graph</pre>')).toEqual([]);
  });
});
