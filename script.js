const search = document.getElementById('siteSearch');
const cards = [...document.querySelectorAll('.service-card')];
const chips = [...document.querySelectorAll('.filter-chip')];
const empty = document.getElementById('emptyState');
const hint = document.getElementById('searchHint');
let activeCategory = 'Tous';

function applyFilters(){
  const q = (search.value || '').trim().toLocaleLowerCase('fr');
  let visible = 0;
  cards.forEach(card => {
    const matchesText = !q || (card.dataset.name + ' ' + card.innerText).toLocaleLowerCase('fr').includes(q);
    const matchesCategory = activeCategory === 'Tous' ||
      (activeCategory === 'Autres' ? card.dataset.category === 'Autres' || card.dataset.category === 'Réseaux sociaux'
       : card.dataset.category === activeCategory);
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if(show) visible++;
  });
  empty.hidden = visible !== 0;
  hint.textContent = q ? `${visible} résultat(s) trouvé(s).` : 'Recherchez parmi les plateformes référencées sur KARL STREAM.';
}
search.addEventListener('input', applyFilters);
document.getElementById('clearSearch').addEventListener('click', () => {search.value=''; applyFilters(); search.focus();});
chips.forEach(chip => chip.addEventListener('click', () => {
  activeCategory = chip.dataset.category;
  chips.forEach(c => c.classList.toggle('selected', c === chip));
  applyFilters();
}));
document.querySelectorAll('.category-card').forEach(button => button.addEventListener('click', () => {
  const target = button.dataset.filter;
  activeCategory = target === 'Films et séries' || target === 'Télévision' || target === 'Animés' || target === 'Vidéos' || target === 'Applications' ? target : 'Autres';
  const matchingChip = chips.find(c => c.dataset.category === activeCategory);
  chips.forEach(c => c.classList.toggle('selected', c === matchingChip));
  document.getElementById('catalogues').scrollIntoView({behavior:'smooth'});
  applyFilters();
}));
document.getElementById('showAll').addEventListener('click', () => {
  activeCategory = 'Tous'; search.value='';
  chips.forEach(c => c.classList.toggle('selected', c.dataset.category === 'Tous'));
  applyFilters();
});
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
applyFilters();
