const byId = id => document.getElementById(id);
const index = byId('index');
const chooser = byId('choose');
const spread = byId('spread');
const steps = revisions.length;
let current = 0;
let copyTimer;

function drawMatrix() {
  const canvas = byId('matrix');
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext('2d');
  context.scale(scale, scale);
  const spacing = 11;
  for (let x = 0; x < width; x += spacing) {
    const u = x / width;
    for (let y = 0; y < height; y += spacing) {
      const v = y / height;
      const wave = v - 0.53 - 0.22 * Math.sin(u * 7.7 - 0.7);
      const amplitude = Math.exp(-wave * wave * 13);
      const stripe = 0.5 + 0.5 * Math.cos(13 * u + 16 * v);
      const size = 1.15 + 5.2 * amplitude * (0.63 + 0.37 * stripe);
      context.fillStyle = 'rgba(49, 90, 211,' + (0.14 + amplitude * (0.25 + stripe * 0.46)) + ')';
      context.fillRect(x - size / 2, y - size / 2, size, size);
    }
  }
}

function passage(text, phrases) {
  const paragraph = document.createElement('p');
  let offset = 0;
  const matches = phrases.map(phrase => ({phrase, at: text.indexOf(phrase)}))
    .filter(match => match.at >= 0)
    .sort((a, b) => a.at - b.at);
  for (const {phrase, at} of matches) {
    paragraph.append(text.slice(offset, at));
    const mark = document.createElement('mark');
    mark.textContent = phrase;
    paragraph.append(mark);
    offset = at + phrase.length;
  }
  paragraph.append(text.slice(offset));
  // The original hypothetical example refers to the word “the” itself.
  const prefix = 'a scorer might place ';
  const node = paragraph.firstChild;
  if (node.textContent.includes(prefix + 'the inside')) {
    const start = node.textContent.indexOf(prefix) + prefix.length;
    const word = node.splitText(start);
    word.splitText(3);
    const em = document.createElement('em');
    word.replaceWith(em);
    em.append(word);
  }
  return paragraph;
}

const comparisons = {
  'wider-pool': {
    caption: 'Words covered in the conditioner answers',
    headings: ['Source', 'Top 100', 'Top 1,000', 'Gain'],
    rows: [
      ['Human', '153 / 173', '165 / 173', '+12'],
      ['GPT-6 Astra', '248 / 271', '256 / 271', '+8'],
      ['Qwen3.5-9B', '364 / 377', '365 / 377', '+1']
    ]
  },
  reversal: {
    caption: 'Mean coverage across 50 ELI5 questions',
    headings: ['Pool', 'Human', 'Frontier', 'Human minus frontier'],
    rows: [
      ['Top 100', '91.96%', '93.36%', '−1.40 pp'],
      ['Top 1,000', '95.71%', '94.93%', '+0.78 pp']
    ]
  },
  layout: {
    caption: 'Page and content counts',
    headings: ['Measure', 'Original', 'Revised'],
    rows: [['Main text', '8 pages', '8 pages'], ['Full paper', '23 pages', '26 pages'], ['Figures', '8', '8'], ['Tables', '21', '21']]
  }
};

function showDetails(data) {
  const detail = byId('detail');
  detail.replaceChildren();
  if (!data) return;
  const table = document.createElement('table');
  table.createCaption().textContent = data.caption;
  const header = table.createTHead().insertRow();
  for (const heading of data.headings) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = heading;
    header.append(cell);
  }
  const body = table.createTBody();
  for (const values of data.rows) {
    const row = body.insertRow();
    for (const value of values) row.insertCell().textContent = value;
  }
  detail.append(table);
}

function showChange() {
  const match = revisions.findIndex(item => '#' + item.slug === location.hash);
  current = Math.max(0, match);
  const change = revisions[current];
  for (const [i, link] of Array.from(index.children).entries()) {
    if (i === current) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  chooser.value = change.slug;
  document.title = change.label + ' · WCS Matrix revisions';
  byId('section').textContent = change.section;
  byId('counter').textContent = (current + 1) + ' of ' + steps;
  byId('heading').textContent = change.title;
  byId('note').textContent = change.note;
  byId('prev').disabled = current === 0;
  byId('next').disabled = current === steps - 1;
  byId('continue').textContent = current === steps - 1 ? 'Back to first change' : 'Next · ' + revisions[current + 1].label;
  byId('source').textContent = change.slug === 'layout'
    ? 'Layout summary of both PDFs'
    : 'Selected passages from both manuscripts';
  byId('copy').lastElementChild.textContent = 'Copy link';
  ['original', 'revised'].forEach((version, i) => {
    const page = spread.children[i];
    const range = change.pages[i];
    page.querySelector('.page-no').textContent = (range.includes('–') ? 'Pages ' : 'Page ') + range;
    const paragraphs = change[version].map(text => passage(text, change.highlights[i]));
    if (change.slug === 'structure' && version === 'original') {
      const list = document.createElement('ol');
      for (const paragraph of paragraphs.splice(2, 4)) {
        const item = document.createElement('li');
        item.append(paragraph);
        list.append(item);
      }
      paragraphs.splice(2, 0, list);
    }
    page.querySelector('.passage').replaceChildren(...paragraphs);
  });
  showDetails(comparisons[change.slug]);
  const top = document.querySelector('main').getBoundingClientRect().top;
  if (top < 0) window.scrollBy(0, top);
}

function navigate(i) {
  if (i >= 0 && i < steps) location.hash = revisions[i].slug;
}

function setStacked(stacked) {
  spread.classList.toggle('stacked', stacked);
  byId('split').setAttribute('aria-pressed', String(!stacked));
  byId('stack').setAttribute('aria-pressed', String(stacked));
}

byId('total').textContent = steps;
revisions.forEach(({slug, label}, i) => {
  const link = document.createElement('a');
  const number = document.createElement('span');
  number.textContent = String(i + 1).padStart(2, '0');
  link.href = '#' + slug;
  link.append(number, label);
  index.append(link);
  chooser.add(new Option(number.textContent + ' · ' + label, slug));
});
chooser.addEventListener('change', () => location.hash = chooser.value);
byId('prev').onclick = () => navigate(current - 1);
byId('next').onclick = () => navigate(current + 1);
byId('continue').onclick = () => navigate((current + 1) % steps);
byId('split').onclick = () => setStacked(false);
byId('stack').onclick = () => setStacked(true);
byId('highlight').onchange = event => spread.classList.toggle('plain', !event.target.checked);
byId('copy').onclick = async event => {
  const label = event.currentTarget.lastElementChild;
  const link = new URL('#' + revisions[current].slug, location.href).href;
  try {
    await navigator.clipboard.writeText(link);
    label.textContent = 'Copied';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => label.textContent = 'Copy link', 2000);
  } catch {
    window.prompt('Copy this link to share the selected change', link);
  }
};
window.addEventListener('hashchange', showChange);
window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.matches('select, input')) return;
  if (event.key === 'ArrowLeft') navigate(current - 1);
  if (event.key === 'ArrowRight') navigate(current + 1);
});
new ResizeObserver(drawMatrix).observe(byId('matrix'));
showChange();
