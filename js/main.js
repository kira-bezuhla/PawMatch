// Entry point and shared prototype interactions for PawMatch
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedAnimals();
  bindPrototypeActions();
  window.addEventListener('langchange', renderFeaturedAnimals);
});

/**
 * Renders featured animals on the home page
 */
function renderFeaturedAnimals() {
  const grid = document.getElementById('featured-animals-grid');
  if (!grid || typeof ANIMALS_DATA === 'undefined') return;

  const featured = ANIMALS_DATA.filter((animal) => animal.featured);
  const tr = key => (typeof t === 'function' ? t(key) : key);
  const trAnimal = (a, f) => (typeof tAnimal === 'function' ? tAnimal(a, f) : a[f]);

  grid.innerHTML = featured
    .map(
      (animal) => `
      <article class="animal-card" data-animal-id="${animal.id}">
        <a href="${ROUTES.animal}?animal=${animal.id}" class="animal-card__banner animal-card__banner--${animal.theme}">
          <img src="assets/images/${animal.id}-0.webp" alt="${animal.name}" loading="lazy" />
        </a>
        <div class="animal-card__body">
          <h3 class="animal-card__name">${animal.name}</h3>
          <div class="animal-card__footer">
            <span class="animal-card__meta">${trAnimal(animal, 'shortMeta')}</span>
            <a href="${ROUTES.animal}?animal=${encodeURIComponent(animal.id)}" class="btn btn--chip">
              ${tr('common.more')}
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/**
 * Attaches placeholder handlers for prototype user flows
 */
function bindPrototypeActions() {
  const reportBtn = document.getElementById('report-found-btn');
  if (reportBtn) {
    reportBtn.addEventListener('click', () => {
      alert('Prototype flow: open "Zgłoś znalezione zwierzę" form.');
    });
  }

  const quizBtn = document.getElementById('start-quiz-btn');
  if (quizBtn) {
    quizBtn.addEventListener('click', () => {
      alert('Prototype flow: start Match compatibility quiz.');
    });
  }

  document.querySelectorAll('.action-card[data-quick]').forEach((card) => {
    card.addEventListener('click', () => {
      const actionType = card.dataset.quick;
      alert(`Prototype flow: quick action "${actionType}".`);
    });
  });
}
