import { element, imageAddress } from './library-content.mjs';

const area = document.querySelector('[data-collection]');
const collection = area.dataset.collection;
const listing = 'insights.html';
const sectionName = 'Insights';
const status = document.querySelector('#content-status');
const requestedId = new URLSearchParams(location.search).get('entry');

function makeImage(entry, className) {
  const image = element('img', '', className);
  image.src = imageAddress(entry.image) ?? 'assets/photos/operations.webp';
  image.alt = '';
  image.width = 840;
  image.height = 525;
  image.loading = className === 'entry-photo' ? 'lazy' : 'eager';
  image.referrerPolicy = 'no-referrer';
  image.addEventListener('error', () => { image.src = 'assets/photos/operations.webp'; }, { once: true });
  return image;
}

function metadata(entry) {
  return [
    entry.sample ? 'Project example' : '',
    entry.category,
    entry.date ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(entry.date + 'T00:00:00Z')) : '',
  ].filter(Boolean).join(' · ');
}

function renderCard(entry) {
  const card = element('article', '', 'service-entry publication-card');
  const title = element('h2', entry.title);
  const link = element('a', 'Read article');
  link.href = `${listing}?entry=${encodeURIComponent(entry.id)}`;
  link.setAttribute('aria-label', `${link.textContent} ${entry.title}`);
  card.append(makeImage(entry, 'entry-photo'), element('p', metadata(entry), 'entry-category'), title, element('p', entry.summary), link);
  return card;
}

function renderDetails(entry) {
  document.title = `${entry.title} | SN Tech Solutions`;
  document.querySelector('main h1').textContent = entry.title;
  document.querySelector('#page-intro').textContent = entry.summary;
  area.className = 'publication-detail';
  const back = element('a', 'Back to ' + sectionName.toLowerCase(), 'back-link');
  back.href = listing;
  area.append(back, element('p', metadata(entry), 'entry-category'), makeImage(entry, 'publication-hero-photo'));

  for (const block of entry.body.split(/\n\s*\n/)) {
    const rows = block.split('\n').map((line) => line.trim()).filter(Boolean);
    if (!rows.length) continue;
    if (rows[0].startsWith('## ')) {
      area.append(element('h2', rows.shift().slice(3)));
    }
    if (rows.length && rows.every((row) => row.startsWith('- '))) {
      const list = element('ul');
      for (const row of rows) list.append(element('li', row.slice(2)));
      area.append(list);
    } else if (rows.length) {
      area.append(element('p', rows.join(' ')));
    }
  }
}

async function load() {
  try {
    const response = await fetch('content.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error();
    const content = (await response.json())[collection];
    if (!Array.isArray(content)) throw new Error();
    if (requestedId) {
      const entry = content.find((item) => item.id === requestedId);
      if (!entry) {
        status.textContent = 'This entry is unavailable.';
        const back = element('a', 'Browse ' + sectionName.toLowerCase(), 'back-link');
        back.href = listing;
        area.append(back);
        return;
      }
      renderDetails(entry);
    } else {
      for (const entry of content) area.append(renderCard(entry));
      if (!content.length) {
        status.textContent = 'Nothing has been published yet.';
        return;
      }
    }
    status.hidden = true;
  } catch {
    status.textContent = 'Content could not load. Refresh the page to try again.';
  }
}
load();
