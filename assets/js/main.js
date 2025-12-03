const chips = document.querySelectorAll('.chip');
const catalogCards = document.querySelectorAll('.catalog-card');
const searchInput = document.getElementById('catalog-search');
const toggleHandle = document.querySelector('.toggle-handle');
const toggle = document.querySelector('.toggle');
const toggleOptions = document.querySelectorAll('.toggle-option');
const form = document.getElementById('booking-form');
const activityFeed = document.getElementById('activity-feed');
const accordionToggles = document.querySelectorAll('.accordion-toggle');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    filterCatalog();
  });
});

if (searchInput) {
  searchInput.addEventListener('input', filterCatalog);
}

function filterCatalog() {
  const active = document.querySelector('.chip.active')?.dataset.filter || 'all';
  const term = searchInput?.value.toLowerCase() || '';
  catalogCards.forEach(card => {
    const matchesCategory = active === 'all' || card.dataset.category === active;
    const matchesSearch = card.dataset.title.toLowerCase().includes(term);
    card.style.display = matchesCategory && matchesSearch ? 'grid' : 'none';
  });
}

// Toggle billing handle animation
if (toggle) {
  toggle.addEventListener('click', () => {
    toggleHandle.style.transform = toggleHandle.style.transform ? '' : 'translateX(100%)';
    toggleOptions.forEach(opt => opt.classList.toggle('active'));
  });
}

// Booking form adds a new entry to activity feed
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const item = document.createElement('div');
    item.className = 'timeline-item';
    const service = data.get('service');
    item.innerHTML = `
      <span class="tag info">Scheduled</span>
      <div>
        <p>${data.get('name')} booked ${service}</p>
        <small>${data.get('location')} · ${data.get('date') || 'next available day'} · prep sent to ${data.get('contact')}</small>
      </div>
    `;
    activityFeed?.prepend(item);
    form.reset();
  });
}

// Accordions
accordionToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const accordion = toggle.parentElement;
    accordion.classList.toggle('open');
  });
});
