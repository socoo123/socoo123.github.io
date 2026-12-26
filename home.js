const theme = document.querySelector('#theme');
const root = document.documentElement;
theme.hidden = false;
theme.setAttribute('aria-pressed', root.dataset.theme !== 'light');
theme.addEventListener('click', () => {
  const dark = root.dataset.theme === 'light';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
  localStorage.setItem('socoo123:theme', root.dataset.theme);
});

const categories = document.querySelectorAll('.categories button');
const search = document.querySelector('.search input');
const sites = document.querySelectorAll('.directory a');
const empty = document.querySelector('.empty');
const statusText = document.querySelector('output');
let group = 'all';

function filterSites() {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  for (const site of sites) {
    site.hidden = (group !== 'all' && site.dataset.group !== group) ||
      (query !== '' && !site.textContent.toLowerCase().includes(query) && !site.pathname.includes(query));
    if (!site.hidden) matches++;
  }
  empty.hidden = matches > 0;
  statusText.textContent = `找到 ${matches} 个站点`;
}

function selectGroup(value) {
  group = value;
  for (const button of categories) {
    button.setAttribute('aria-pressed', button.dataset.group === group);
  }
  filterSites();
}

for (const button of categories) {
  button.addEventListener('click', () => selectGroup(button.dataset.group));
}
search.addEventListener('input', filterSites);
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  selectGroup('all');
  search.focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target !== search) {
    event.preventDefault();
    search.focus();
  }
});

document.querySelector('#count').textContent = sites.length;
document.querySelector('.tools').hidden = false;
filterSites();
