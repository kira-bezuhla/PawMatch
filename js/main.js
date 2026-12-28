// Entry point and shared prototype interactions for PawMatch
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedAnimals();
  bindPrototypeActions();
  window.addEventListener('langchange', renderFeaturedAnimals);
});

/**
 * Randomly rotates each pet card's photo (0..3) at independent intervals
 */
/**
 * Randomly rotates each pet card's photo (0..3) at independent, calm intervals without flashing
 */
function startPhotoRotation(container) {
  if (!container) return;

  container.querySelectorAll('img[data-rotate-id]').forEach((img) => {
    const id = img.dataset.rotateId;
    let current = Number(img.dataset.photoIdx || 0);

    const scheduleNext = (delay) => {
      setTimeout(() => {
        if (!img.isConnected) return;

        // Pause if user is hovering over this card
        if (img.closest('.animal-card')?.matches(':hover')) {
          return scheduleNext(4000);
        }

        let next = Math.floor(Math.random() * 4);
        if (next === current) next = (current + 1 + Math.floor(Math.random() * 3)) % 4;
        current = next;
        img.dataset.photoIdx = String(next);

        // Preload in memory so the swap is instant with zero background flash
        const nextSrc = `assets/images/${id}-${next}.webp`;
        const loader = new Image();
        loader.onload = () => {
          if (img.isConnected) img.src = nextSrc;
        };
        loader.src = nextSrc;

        // Next swap in 10–20 seconds
        scheduleNext(10000 + Math.random() * 10000);
      }, delay);
    };

    // Staggered start (5–15 s)
    scheduleNext(5000 + Math.random() * 10000);
  });
}

/**
 * Renders all animals in a horizontal scrollable carousel on the home page
 */
function renderFeaturedAnimals() {
  const track = document.getElementById('featured-animals-carousel');
  if (!track || typeof ANIMALS_DATA === 'undefined') return;

  const tr = key => (typeof t === 'function' ? t(key) : key);
  const trAnimal = (a, f) => (typeof tAnimal === 'function' ? tAnimal(a, f) : a[f]);
  const trVal = v => (typeof tVal === 'function' ? tVal(v) : v);

  track.innerHTML = ANIMALS_DATA
    .map(
      (animal) => `
      <article class="animal-card carousel-card" data-animal-id="${animal.id}">
        <a href="${ROUTES.animal}?animal=${encodeURIComponent(animal.id)}" class="animal-card__link">
          <span class="species-tag">${trVal(animal.species)}</span>
          <div class="animal-card__banner animal-card__banner--${animal.theme}">
            <img src="assets/images/${animal.id}-0.webp" data-rotate-id="${animal.id}" data-photo-idx="0" alt="${animal.name}" loading="lazy" />
          </div>
          <div class="animal-card__body">
            <h3 class="animal-card__name">${animal.name}</h3>
            <p class="animal-card__meta">${trAnimal(animal, 'shortMeta')}</p>
            <div class="animal-card__footer">
              <span class="btn btn--chip">${tr('common.more')}</span>
            </div>
          </div>
        </a>
      </article>
    `
    )
    .join('');

  startPhotoRotation(track);

  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  if (prevBtn && nextBtn) {
    prevBtn.onclick = () => track.scrollBy({ left: -310, behavior: 'smooth' });
    nextBtn.onclick = () => track.scrollBy({ left: 310, behavior: 'smooth' });

    const toggleButtons = () => {
      prevBtn.style.opacity = track.scrollLeft <= 10 ? '0.45' : '1';
      nextBtn.style.opacity = (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) ? '0.45' : '1';
    };
    track.addEventListener('scroll', toggleButtons);
    setTimeout(toggleButtons, 100);
  }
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

  document.querySelectorAll('.action-card[data-quick]').forEach((card) => {
    card.addEventListener('click', () => {
      const actionType = card.dataset.quick;
      if (actionType === 'shelters') {
        alert(
          'Inne schroniska w okolicy:\n\n' +
          '1. Schronisko dla Bezdomnych Zwierząt w Krakowie (KTOZ)\n' +
          '   ul. Rybna 3, 30-254 Kraków\n' +
          '   Tel: 12 429 74 72\n\n' +
          '2. Schronisko w Borku (Fundacja Straż Obrony Zwierząt)\n' +
          '   Borek 29, 32-765 Rzezawa\n\n' +
          '3. Przytulisko w Harbutowicach\n' +
          '   Harbutowice 185, 32-440 Sułkowice'
        );
      } else {
        alert(`Prototype flow: quick action "${actionType}".`);
      }
    });
  });
}
