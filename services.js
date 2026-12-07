const controls = document.querySelector('.catalogue-controls');
const search = document.querySelector('#service-search');
const filters = [...document.querySelectorAll('.category-filters button')];
const entries = [...document.querySelectorAll('.service-entry')].map((card) => ({
  card,
  category: card.dataset.category,
  text: card.textContent.toLowerCase(),
}));
const count = document.querySelector('.result-count');
const empty = document.querySelector('.result-empty');
const params = new URLSearchParams(window.location.search);
const initialCategory = params.get('category');
let category = filters.some((button) => button.dataset.category === initialCategory)
  ? initialCategory
  : 'all';

function renderServices() {
  const query = search.value.toLowerCase().trim();
  let visible = 0;

  for (const entry of entries) {
    const matchesCategory = category === 'all' || entry.category === category;
    const matchesQuery = !query || entry.text.includes(query);
    entry.card.hidden = !matchesCategory || !matchesQuery;
    if (!entry.card.hidden) visible += 1;
  }

  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }

  count.textContent = visible === entries.length
    ? `${entries.length} services`
    : `Showing ${visible} of ${entries.length} services`;
  empty.hidden = visible !== 0;
}

controls.hidden = false;
search.addEventListener('input', renderServices);

for (const button of filters) {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    renderServices();
  });
}

empty.querySelector('button').addEventListener('click', () => {
  category = 'all';
  search.value = '';
  renderServices();
  search.focus();
});

renderServices();
