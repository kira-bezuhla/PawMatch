// Page-specific rendering and local prototype flows.
const params = new URLSearchParams(location.search);
const animal = ANIMALS_DATA.find(item => item.id === params.get('animal'));
const fromMatch = params.get('from') === 'match';
const tr = key => (typeof t === 'function' ? t(key) : key);
const trVal = value => (typeof tVal === 'function' ? tVal(value) : value);
const trAnimal = (item, field) => (typeof tAnimal === 'function' ? tAnimal(item, field) : item[field]);

const profileUrl = (item, match = false) => `${ROUTES.animal}?animal=${item.id}${match ? '&from=match' : ''}`;
const readAnswers = () => { try { return JSON.parse(sessionStorage.getItem('pawmatch.answers') || '{}'); } catch { return {}; } };
const saveAnswers = answers => sessionStorage.setItem('pawmatch.answers', JSON.stringify(answers));
const heading = (title, subtitle = '') => `<h1 class="section-title">${title}</h1><p class="page__intro">${subtitle}</p>`;
const options = values => values.map(value => `<option value="${value}">${trVal(value)}</option>`).join('');
const banner = item => `<div class="animal-card__banner animal-card__banner--${item.theme}"><img src="assets/images/${item.id}-0.webp" data-rotate-id="${item.id}" data-photo-idx="0" alt="${item.name}" loading="lazy"></div>`;
const card = (item, match = false, score = null) => `<article class="animal-card"><a class="animal-card__link" href="${profileUrl(item, match)}"><span class="species-tag">${trVal(item.species)}</span>${banner(item)}<div class="animal-card__body"><h2>${item.name}</h2><p>${trAnimal(item, 'shortMeta')} · ${trVal(item.breed)}</p><p>${trAnimal(item, 'description')}</p>${score === null ? '' : score < 0 ? `<p class="warning">${tr('match.uncertain')}</p>` : `<strong class="match-score">${tr('match.score')} ${score}%</strong>`}<span class="btn btn--outline-primary">${tr('common.more')}</span></div></a></article>`;
const field = (label, name, type = 'text') => `<label>${label}<input name="${name}" type="${type}" required></label>`;
const question = (q, answers = {}) => `<fieldset><legend>${trVal(q.label)}</legend><div class="choices">${q.options.map((label, i) => `<label class="choice"><input type="radio" name="${q.key}" value="${i}" required ${String(answers[q.key]) === String(i) ? 'checked' : ''}><span>${trVal(label)}</span></label>`).join('')}</div></fieldset>`;
const formData = form => Object.fromEntries(new FormData(form));
const back = (url, label) => `<a class="section-link" href="${url}">← ${label}</a>`;
function missing(root) { root.innerHTML = heading(tr('catalog.missing')) + back(ROUTES.adopt, tr('catalog.back')); }

// Catalog filters are combined; breed choices depend on species.
function renderCatalog(root) {
  const groups = [
    ['species', tr('catalog.species'), ['Pies', 'Kot', 'Inne']],
    ['ageGroup', tr('catalog.ageGroup'), ['Młody', 'Dorosły', 'Senior']],
    ['gender', tr('catalog.gender'), ['samiec', 'samica']],
    ['size', tr('catalog.size'), ['Mały', 'Średni', 'Duży']],
    ['activity', tr('catalog.activity'), ['Spokojny', 'Umiarkowany', 'Energiczny']]
  ];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const chips = (key, label, values) => `<fieldset><legend>${label}</legend><div class="filter-chips">${values.map(value => `<label class="choice"><input type="checkbox" name="${key}" value="${value}"><span>${cap(trVal(value))}</span></label>`).join('')}</div></fieldset>`;
  root.innerHTML = `<div class="split catalog-layout"><aside class="panel"><h2>${tr('catalog.filters')}</h2><form id="filters"><label>${tr('catalog.search')}<input name="search" placeholder="${tr('catalog.search.placeholder')}"></label>${chips(...groups[0])}<div id="breed-filters" hidden></div>${groups.slice(1).map(group => chips(...group)).join('')}<button class="section-link filter-reset" type="reset">${tr('catalog.reset')}</button></form></aside><section><div class="catalog-heading"><h1>${tr('catalog.title')}</h1><p id="count" role="status"></p></div><div class="catalog-grid" id="catalog"></div></section></div>`;
  const form = root.querySelector('form');
  const selected = key => new FormData(form).getAll(key);
  function breeds() {
    const species = selected('species'), previous = selected('breed');
    const panel = root.querySelector('#breed-filters');
    panel.hidden = !species.length;
    panel.innerHTML = species.length ? chips('breed', tr('catalog.breed'), [...new Set(ANIMALS_DATA.filter(a => species.includes(a.species)).map(a => a.breed))]) : '';
    panel.querySelectorAll('input').forEach(input => input.checked = previous.includes(input.value));
  }
  function update() {
    const search = form.elements.search.value.toLowerCase().trim();
    const items = ANIMALS_DATA.filter(a => a.name.toLowerCase().includes(search) && [...groups.map(g => g[0]), 'breed'].every(key => !selected(key).length || selected(key).includes(a[key])));
    root.querySelector('#count').textContent = `${tr('catalog.found')} ${items.length}`;
    const catalog = root.querySelector('#catalog');
    catalog.innerHTML = items.map(a => card(a)).join('') || `<p>${tr('catalog.empty')}</p>`;
    if (typeof startPhotoRotation === 'function') startPhotoRotation(catalog);
  }
  form.addEventListener('input', e => { if (e.target.name === 'species') breeds(); update(); });
  form.addEventListener('reset', () => setTimeout(() => { breeds(); update(); }, 0));
  breeds(); update();
}

function renderAnimal(root) {
  if (!animal) return missing(root);
  const details = animal.profile;
  const scenes = [tr('animal.scene.0'), tr('animal.scene.1'), tr('animal.scene.2'), tr('animal.scene.3')];
  const traits = [tr('animal.trait.0'), tr('animal.trait.1'), tr('animal.trait.2'), tr('animal.trait.3')];
  const speciesLabel = trVal(animal.species === 'Inne' ? 'Królik' : animal.species);
  const sizeLabel = trVal(animal.fullMeta.split(', ').pop());

  root.innerHTML = `
    <div class="profile-breadcrumb">${back(fromMatch ? 'match.html?results=1' : ROUTES.adopt, fromMatch ? tr('animal.backMatch') : tr('catalog.title'))} / ${trVal(animal.species)} / <strong>${animal.name}</strong></div>
    <div class="profile">
      <section>
        <div class="animal-card__banner animal-card__banner--${animal.theme} profile-main-photo">
          <img id="profile-main-img" src="assets/images/${animal.id}-0.webp" alt="${animal.name} — ${scenes[0]}">
        </div>
        <div class="choices profile-gallery">
          ${scenes.map((label, i) => `
            <button type="button" class="profile-thumb" data-photo="${i}" aria-pressed="${i === 0}" aria-label="${animal.name} — ${label}">
              <img src="assets/images/${animal.id}-${i}.webp" alt="${animal.name} — ${label}" loading="lazy">
              <span>${label}</span>
            </button>
          `).join('')}
        </div>
      </section>
      <section class="profile-info">
        <h1>${animal.name}</h1>
        <p class="profile-meta">${speciesLabel}, ${trVal(animal.gender)}, ${trVal(animal.age)}, ${sizeLabel}, ${tr('animal.stayPrefix')} ${trVal(details.stay)}</p>
        <p class="profile-meta">${tr('animal.breedPrefix')} ${trVal(animal.breed)}</p>
        <div class="profile-tags">${details.tags.map(tag => `<span>${trVal(tag)}</span>`).join('')}</div>
        <p class="profile-description">${trAnimal(animal, 'profileDesc')}</p>
        <div class="profile-traits">
          ${traits.map((label, i) => {
            const [value, text] = details.traits[i];
            const translatedText = trVal(text);
            return `<div class="profile-trait"><strong>${label}</strong><meter min="0" max="100" value="${value}" aria-label="${label}: ${translatedText}"></meter><span>${translatedText}</span></div>`;
          }).join('')}
        </div>
        <div class="choices profile-actions">
          <a class="btn btn--primary" href="application.html?animal=${animal.id}${fromMatch ? '&from=match' : ''}">${tr('animal.applyBtn')}</a>
          <a class="btn btn--outline-primary" href="behavior.html?animal=${animal.id}">${tr('animal.meetBtn')}</a>
        </div>
      </section>
    </div>`;

  const mainImg = root.querySelector('#profile-main-img');
  root.querySelectorAll('[data-photo]').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.photo);
      mainImg.src = `assets/images/${animal.id}-${i}.webp`;
      mainImg.alt = `${animal.name} — ${scenes[i]}`;
      root.querySelectorAll('[data-photo]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    };
  });
}

// Scores are illustrative, not adoption eligibility decisions.
function matchScore(item, answers) { if (MATCH_QUESTIONS.some(q => !Number.isInteger(item[q.key]))) return -1; return Math.round(100 * MATCH_QUESTIONS.reduce((sum, q) => { const diff = Number(answers[q.key]) - item[q.key]; return sum + (q.key === 'energy' ? 1 - Math.abs(diff) / 2 : diff >= 0 ? 1 : 1 + diff / 2); }, 0) / MATCH_QUESTIONS.length); }

function renderMatch(root) {
  let answers = readAnswers();
  function results() {
    const ranked = ANIMALS_DATA.map(a => ({ a, score: matchScore(a, answers) })).sort((a, b) => b.score - a.score);
    root.innerHTML = heading(tr('match.results.title'), tr('match.results.subtitle')) + `<div class="split"><aside class="panel"><h2>${tr('match.yourAnswers')}</h2>${MATCH_QUESTIONS.map(q => `<p>${trVal(q.label)}<br><strong>${trVal(q.options[answers[q.key]])}</strong></p>`).join('')}<button class="btn btn--outline-primary" id="edit">${tr('match.editAnswers')}</button><button class="btn btn--outline-primary" id="restart">${tr('match.restart')}</button></aside><section><label>${tr('catalog.species')}<select id="result-species"><option value="Wszystkie">${tr('match.allSpecies')}</option>${options(['Pies', 'Kot', 'Inne'])}</select></label><div id="match-warning" role="status"></div><div class="catalog-grid" id="results"></div></section></div>`;
    const draw = () => {
      const val = root.querySelector('#result-species').value;
      const selected = ranked.filter(x => val === 'Wszystkie' || x.a.species === val);
      root.querySelector('#match-warning').innerHTML = selected.some(x => x.score >= 70) ? '' : `<div class="warning">${tr('match.lowWarning')}</div>`;
      root.querySelector('#results').innerHTML = selected.map(x => card(x.a, true, x.score)).join('');
    };
    root.querySelector('#result-species').onchange = draw;
    root.querySelector('#edit').onclick = quiz;
    root.querySelector('#restart').onclick = () => { answers = {}; saveAnswers(answers); quiz(); };
    draw();
  }
  function quiz() {
    root.innerHTML = heading(tr('match.title'), tr('match.subtitle')) + `<div class="profile"><form id="quiz" novalidate><div id="quiz-error" role="alert"></div><progress max="5" value="0"></progress><p id="progress-label"></p>${MATCH_QUESTIONS.map(q => question(q, answers)).join('')}<div class="choices"><button class="btn btn--primary">${tr('match.seeResults')}</button><button type="button" id="clear" class="btn btn--outline-primary">${tr('match.clear')}</button></div></form><aside class="panel"><h2>${tr('match.howTitle')}</h2><p>${tr('match.howDesc')}</p></aside></div>`;
    const form = root.querySelector('form');
    const progress = () => {
      const n = Object.keys(formData(form)).length;
      root.querySelector('progress').value = n;
      root.querySelector('#progress-label').textContent = tr('match.progress').replace('{n}', n);
    };
    form.onchange = progress;
    form.onsubmit = e => {
      e.preventDefault();
      const missingQ = MATCH_QUESTIONS.filter(q => !formData(form)[q.key]);
      form.querySelectorAll('fieldset').forEach((el, i) => el.classList.toggle('invalid-group', missingQ.includes(MATCH_QUESTIONS[i])));
      root.querySelector('#quiz-error').textContent = missingQ.length ? tr('match.missingError') + missingQ.map(q => trVal(q.label)).join(' ') : '';
      if (missingQ.length) { form.querySelector('.invalid-group input').focus(); return; }
      answers = formData(form); saveAnswers(answers); results();
    };
    root.querySelector('#clear').onclick = () => { answers = {}; saveAnswers(answers); quiz(); };
    progress();
  }
  if (params.has('results') && MATCH_QUESTIONS.every(q => answers[q.key] !== undefined)) results(); else quiz();
}

// Review and confirmation are simulated; no personal data leaves the page.
function reviewForm(root, form, returnUrl) {
  form.onsubmit = e => {
    e.preventDefault();
    const data = formData(form);
    const review = document.createElement('section');
    review.className = 'panel review';
    review.innerHTML = `<h2>${tr('app.reviewTitle')}</h2><dl></dl><div class="choices"><button class="btn btn--primary" id="confirm">${tr('app.confirm')}</button><button class="btn btn--outline-primary" id="edit-form">${tr('app.edit')}</button></div>`;
    const labels = { name: tr('app.name'), email: tr('app.email'), phone: tr('app.phone'), city: tr('app.city'), alone: tr('app.alone'), notes: tr('app.why'), consent: 'OK' };
    Object.entries(data).forEach(([key, value]) => {
      const q = MATCH_QUESTIONS.find(q => q.key === key);
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = q ? trVal(q.label) : (labels[key] || key);
      dd.textContent = q ? trVal(q.options[value]) : trVal(value);
      review.querySelector('dl').append(dt, dd);
    });
    form.hidden = true;
    form.after(review);
    review.querySelector('#edit-form').onclick = () => { review.remove(); form.hidden = false; };
    review.querySelector('#confirm').onclick = () => {
      root.innerHTML = `<section class="panel success"><h1>${tr('app.thanksTitle')}</h1><p>${tr('app.thanksText')}</p><a class="btn btn--primary" href="${returnUrl}">${tr('common.backHome')}</a><a class="btn btn--outline-primary" href="behavior.html?return=1">${tr('app.postHelp')}</a></section>`;
    };
  };
}

function renderApplication(root) {
  if (!animal) return missing(root);
  const answers = fromMatch ? readAnswers() : {};
  root.innerHTML = back(profileUrl(animal, fromMatch), tr('app.backProfile')) + `<div class="split"><aside class="panel">${banner(animal)}<h2>${animal.name}</h2><p>${trAnimal(animal, 'shortMeta')}</p><p>${tr('app.steps')}</p></aside><section>${heading(tr('app.title'), tr('app.subtitle'))}${fromMatch ? `<p class="notice">${tr('app.prefillNotice')}</p>` : ''}<form><h2>${tr('app.contactSection')}</h2><div class="fields">${field(tr('app.name'), 'name')}${field(tr('app.phone'), 'phone', 'tel')}${field(tr('app.email'), 'email', 'email')}</div><h2>${tr('app.careSection')}</h2>${field(tr('app.city'), 'city')}${question({ key: 'alone', label: tr('app.alone'), options: [tr('app.alone.0'), tr('app.alone.1'), tr('app.alone.2')] })}<fieldset><legend>${tr('app.household')}</legend><div class="choices">${['Dzieci', 'Psy', 'Koty'].map(x => `<label class="choice"><input type="checkbox" name="home-${x}" value="Tak"><span>${trVal(x)}</span></label>`).join('')}</div></fieldset>${MATCH_QUESTIONS.map(q => question(q, answers)).join('')}<label>${tr('app.why')} ${animal.name}?<textarea name="notes"></textarea></label><label class="consent"><input type="checkbox" name="consent" value="Tak" required> ${tr('app.consent')}</label><div class="choices"><button class="btn btn--primary">${tr('app.submit')}</button><a class="btn btn--outline-primary" href="${profileUrl(animal, fromMatch)}">${tr('common.cancel')}</a></div></form></section></div>`;
  reviewForm(root, root.querySelector('form'), ROUTES.home);
}

function renderBehavior(root) {
  root.innerHTML = back('index.html', tr('behavior.backHome')) + heading(tr('behavior.title'), tr('behavior.subtitle')) + `<div class="behavior-layout"><form><h2>${tr('behavior.sec1')}</h2>${question({ key: 'species', label: tr('behavior.species'), options: ['Pies', 'Kot', 'Inne'] }).replaceAll('value="0"', 'value="Pies"').replaceAll('value="1"', 'value="Kot"').replaceAll('value="2"', 'value="Inne"')}<div class="fields">${field(tr('behavior.pet'), 'pet')}${field(tr('behavior.age'), 'age')}<label>${tr('behavior.breed')}<input name="breed"></label></div><h2>${tr('behavior.sec2')}</h2><div class="fields"><label>${tr('behavior.reason')}<select name="reason">${options(['Agresja', 'Lęk', 'Niszczenie', 'Załatwianie się', 'Adaptacja po adopcji', 'Rozważam zwrot zwierzęcia', 'Nie wiem', 'Inne'])}</select></label><label>${tr('behavior.duration')}<select name="duration">${options(['Od kilku dni', 'Od kilku tygodni', 'Od kilku miesięcy'])}</select></label></div><label>${tr('behavior.notes')}<textarea name="notes" required minlength="50" placeholder="${tr('behavior.notesPlaceholder')}"></textarea></label><p id="note-count" role="status">${tr('behavior.notesCount').replace('{n}', 0)}</p><label class="consent"><input type="checkbox" name="health"> ${tr('behavior.health')}</label><label class="consent"><input type="checkbox" name="urgent"> ${tr('behavior.urgent')}</label><div id="urgent-warning" role="alert"></div><h2>${tr('behavior.sec3')}</h2><div class="fields">${field(`${tr('app.name')} *`, 'name')}${field(`${tr('app.phone')} *`, 'phone', 'tel')}${field(`${tr('app.email')} *`, 'email', 'email')}<label>${tr('behavior.date')}<input type="date" name="date"></label><label>${tr('behavior.hour')}<select name="hour">${options(['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'])}</select></label></div><label class="consent"><input type="checkbox" name="consent" required> ${tr('behavior.consent')}</label><div class="choices"><button class="btn btn--primary">${tr('behavior.submit')}</button><a class="btn btn--outline-primary" href="index.html">${tr('common.cancel')}</a></div></form><aside class="panel info-panel"><h2>${tr('behavior.howTitle')}</h2><p>${tr('behavior.howSteps')}</p><div class="error-box"><strong>${tr('behavior.urgentBoxTitle')}</strong><p>${tr('behavior.urgentBoxText')}</p></div><div class="illustration">${tr('behavior.illustration')}</div></aside></div>`;
  const form = root.querySelector('form'), e = form.elements;
  if (animal) { e.pet.value = animal.name; e.species.value = animal.species; e.age.value = trVal(animal.age); e.breed.value = trVal(animal.breed); }
  if (params.has('return')) e.reason.value = 'Rozważam zwrot zwierzęcia';
  const now = new Date(); e.date.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  e.notes.oninput = () => { const n = e.notes.value.trim().length; root.querySelector('#note-count').textContent = tr('behavior.notesCount').replace('{n}', n); e.notes.setCustomValidity(n < 50 ? tr('behavior.notesInvalid') : ''); };
  e.urgent.onchange = () => { root.querySelector('#urgent-warning').innerHTML = e.urgent.checked ? `<div class="error-box">${tr('behavior.urgentAlert')}</div>` : ''; form.querySelector('button[type=submit],button:not([type])').disabled = e.urgent.checked; };
  function outcome(title, text, kind, actions = []) {
    let panel = root.querySelector('#outcome'); if (panel) panel.remove();
    panel = document.createElement('section'); panel.id = 'outcome'; panel.className = 'panel success ' + kind;
    panel.innerHTML = `<h1>${title}</h1><p>${text}</p><div class="choices"></div><a class="btn btn--outline-primary" href="index.html">${tr('common.backHome')}</a>`;
    actions.forEach(([label, fn]) => { const btn = document.createElement('button'); btn.className = 'btn btn--primary'; btn.textContent = label; btn.onclick = fn; panel.querySelector('.choices').append(btn); });
    form.hidden = true; form.after(panel); panel.scrollIntoView({ block: 'start' });
  }
  const edit = () => { root.querySelector('#outcome')?.remove(); form.hidden = false; };
  form.onsubmit = event => {
    event.preventDefault();
    if (e.urgent.checked) return;
    if (e.health.checked) return outcome(tr('behavior.out.vetTitle'), tr('behavior.out.vetText'), 'info-panel', [[tr('behavior.out.backForm'), edit]]);
    if (e.reason.value === 'Nie wiem' || e.reason.value === 'Inne') return outcome(tr('behavior.out.assessTitle'), tr('behavior.out.assessText'), 'info-panel', [[tr('behavior.out.sendAssess'), () => outcome(tr('behavior.out.assessDoneTitle'), tr('behavior.out.assessDoneText'), '')], [tr('behavior.out.fixDesc'), edit]]);
    if (e.date.value && (new Date(e.date.value + 'T12:00').getDay() === 0 || e.hour.value === '12:00')) return outcome(tr('behavior.out.noSlotTitle'), tr('behavior.out.noSlotText'), 'warning', [[tr('behavior.out.otherSlots'), edit], [tr('behavior.out.waitlist'), () => outcome(tr('behavior.out.waitlist'), tr('behavior.out.waitlistText'), '')]]);
    outcome(tr('behavior.out.okTitle'), e.date.value ? tr('behavior.out.okDate').replace('{date}', e.date.value).replace('{hour}', e.hour.value) : tr('behavior.out.okNoDate'), '', [[tr('behavior.out.changeDate'), edit], [tr('behavior.out.cancelReq'), () => outcome(tr('behavior.out.cancelledTitle'), tr('behavior.out.cancelledText'), '')]]);
  };
}

function renderDonate(root) {
  const pets = DONATION_CONFIG.petIds.map(id => ANIMALS_DATA.find(a => a.id === id)).filter(Boolean);
  const state = { goal: 'general', petId: pets[0]?.id || 'burek', frequency: 'once', amount: 50, isCustom: false, customValue: '', method: 'transfer' };

  const getSelectedPet = () => pets.find(p => p.id === state.petId) || pets[0];
  const getActiveAmount = () => { const val = state.isCustom ? Number(state.customValue) : state.amount; return Number.isFinite(val) && val > 0 ? val : 0; };
  const getTransferTitle = () => {
    const base = state.goal === 'animal' ? `${tr('donate.title.animal')} ${getSelectedPet().name}` : tr('donate.title.general');
    return state.frequency === 'monthly' ? `${base} ${tr('donate.title.monthlySuffix')}` : base;
  };
  const getTaxGoal = () => (state.goal === 'animal' ? `${tr('donate.tax.goal.animal')} ${getSelectedPet().name}` : tr('donate.tax.goal.general'));

  const qrSvg = `<svg class="donate-qr__svg" viewBox="0 0 120 120" role="img" aria-label="${tr('donate.tab.qr')}"><rect width="120" height="120" fill="#ffffff" rx="8"/><g fill="#111827"><path d="M10 10h34v34H10zm6 6v22h22V16zm6 6h10v10H22z"/><path d="M76 10h34v34H76zm6 6v22h22V16zm6 6h10v10H88z"/><path d="M10 76h34v34H10zm6 6v22h22V82zm6 6h10v10H22z"/><rect x="52" y="10" width="8" height="8"/><rect x="64" y="16" width="6" height="12"/><rect x="52" y="26" width="10" height="8"/><rect x="52" y="40" width="8" height="10"/><rect x="10" y="52" width="12" height="8"/><rect x="28" y="52" width="8" height="8"/><rect x="42" y="52" width="16" height="8"/><rect x="64" y="48" width="10" height="12"/><rect x="80" y="52" width="12" height="8"/><rect x="98" y="52" width="12" height="10"/><rect x="18" y="64" width="14" height="6"/><rect x="48" y="66" width="12" height="8"/><rect x="68" y="66" width="10" height="10"/><rect x="84" y="66" width="10" height="8"/><rect x="52" y="80" width="8" height="12"/><rect x="64" y="82" width="12" height="8"/><rect x="82" y="80" width="12" height="12"/><rect x="100" y="76" width="10" height="14"/><rect x="52" y="98" width="14" height="12"/><rect x="72" y="96" width="10" height="14"/><rect x="88" y="98" width="22" height="12"/></g></svg>`;

  function copyRow(label, value, copyable = true) {
    return `<div class="donate-card"><div class="donate-card__content"><span class="donate-card__label">${label}</span><strong class="donate-card__value">${value}</strong></div>${copyable ? `<button type="button" class="btn btn--copy" data-copy="${value.replace(/"/g, '&quot;')}">${tr('donate.copy')}</button>` : ''}</div>`;
  }

  function renderRightPanel() {
    const amount = getActiveAmount();
    const amountText = amount > 0 ? `${amount} zł${state.frequency === 'monthly' ? ` ${tr('donate.perMonth')}` : ''}` : tr('donate.enterAmount');
    let body = '';
    if (state.method === 'transfer') {
      body = `<div class="donate-card donate-card--summary"><span>${tr('donate.yourDonation')} <strong>${amountText}</strong></span></div>${copyRow(tr('donate.recipient'), DONATION_CONFIG.recipient)}${copyRow(tr('donate.iban'), DONATION_CONFIG.iban)}${copyRow(tr('donate.transferTitle'), getTransferTitle())}`;
    } else if (state.method === 'qr') {
      body = `<div class="donate-card donate-card--summary"><span>${tr('donate.yourDonation')} <strong>${amountText}</strong></span></div><div class="donate-qr"><div class="donate-qr__box">${qrSvg}</div><div class="donate-qr__info"><h3>${tr('donate.qr.title')}</h3><p>${tr('donate.qr.desc')}</p><p class="donate-qr__note">${tr('donate.qr.note')}</p></div></div>`;
    } else {
      body = `<div class="donate-card donate-tax-hero"><strong class="donate-tax-hero__percent">1,5%</strong><p>${tr('donate.tax.desc')}</p></div>${copyRow(tr('donate.tax.org'), DONATION_CONFIG.organization, false)}${copyRow(tr('donate.tax.krs'), DONATION_CONFIG.krs)}${copyRow(tr('donate.tax.goal'), getTaxGoal())}<ol class="donate-steps"><li><span>1</span><p>${tr('donate.tax.step1')}</p></li><li><span>2</span><p>${tr('donate.tax.step2')}</p></li></ol>`;
    }
    const panel = root.querySelector('#donate-panel-body');
    if (panel) panel.innerHTML = body;
    root.querySelectorAll('[data-method]').forEach(btn => {
      const active = btn.dataset.method === state.method;
      btn.classList.toggle('donate-tab--active', active);
      btn.setAttribute('aria-selected', active);
    });
  }

  function render() {
    root.innerHTML = `<div class="donate-layout"><section class="donate-config">${heading(tr('donate.title'), tr('donate.subtitle'))}<div class="donate-group"><h2 class="donate-group__title">${tr('donate.goal')}</h2><div class="donate-grid-2"><button type="button" class="donate-option ${state.goal === 'general' ? 'donate-option--active' : ''}" data-goal="general" aria-pressed="${state.goal === 'general'}"><strong>${tr('donate.goal.general')}</strong><span>${tr('donate.goal.general.desc')}</span></button><button type="button" class="donate-option ${state.goal === 'animal' ? 'donate-option--active' : ''}" data-goal="animal" aria-pressed="${state.goal === 'animal'}"><strong>${tr('donate.goal.animal')}</strong><span>${tr('donate.goal.animal.desc')}</span></button></div><div class="donate-pets" ${state.goal === 'animal' ? '' : 'hidden'}><span class="donate-pets__label">${tr('donate.pickPet')}</span><div class="donate-pets__list">${pets.map(pet => `<button type="button" class="donate-pet-pill ${state.petId === pet.id ? 'donate-pet-pill--active' : ''}" data-pet="${pet.id}" aria-pressed="${state.petId === pet.id}">${pet.name}</button>`).join('')}</div></div></div><div class="donate-group"><h2 class="donate-group__title">${tr('donate.frequency')}</h2><div class="donate-grid-2"><button type="button" class="donate-option ${state.frequency === 'once' ? 'donate-option--active' : ''}" data-frequency="once" aria-pressed="${state.frequency === 'once'}"><strong>${tr('donate.once')}</strong><span>${tr('donate.once.desc')}</span></button><button type="button" class="donate-option ${state.frequency === 'monthly' ? 'donate-option--active' : ''}" data-frequency="monthly" aria-pressed="${state.frequency === 'monthly'}"><strong>${tr('donate.monthly')}</strong><span>${tr('donate.monthly.desc')}</span></button></div></div><div class="donate-group"><h2 class="donate-group__title">${tr('donate.amount')}</h2><div class="donate-amounts">${DONATION_CONFIG.amounts.map(val => `<button type="button" class="donate-amount ${!state.isCustom && state.amount === val ? 'donate-option--active' : ''}" data-amount="${val}" aria-pressed="${!state.isCustom && state.amount === val}">${val} zł</button>`).join('')}<button type="button" class="donate-amount ${state.isCustom ? 'donate-option--active' : ''}" data-amount="custom" aria-pressed="${state.isCustom}">${tr('donate.custom')}</button></div><div class="donate-custom" ${state.isCustom ? '' : 'hidden'}><label for="custom-amount-input">${tr('donate.custom.label')}</label><input id="custom-amount-input" type="number" min="1" step="1" placeholder="${tr('donate.custom.placeholder')}" value="${state.customValue}"></div></div></section><aside class="panel info-panel donate-panel" aria-label="Szczegóły płatności"><div class="donate-tabs" role="tablist"><button type="button" role="tab" class="donate-tab" data-method="transfer">${tr('donate.tab.transfer')}</button><button type="button" role="tab" class="donate-tab" data-method="qr">${tr('donate.tab.qr')}</button><button type="button" role="tab" class="donate-tab" data-method="tax">${tr('donate.tab.tax')}</button></div><div id="donate-panel-body" class="donate-panel__body"></div></aside></div>`;
    renderRightPanel();
  }

  root.addEventListener('click', async e => {
    const goalBtn = e.target.closest('[data-goal]'); if (goalBtn) { state.goal = goalBtn.dataset.goal; return render(); }
    const petBtn = e.target.closest('[data-pet]'); if (petBtn) { state.petId = petBtn.dataset.pet; return render(); }
    const freqBtn = e.target.closest('[data-frequency]'); if (freqBtn) { state.frequency = freqBtn.dataset.frequency; return render(); }
    const amountBtn = e.target.closest('[data-amount]');
    if (amountBtn) {
      if (amountBtn.dataset.amount === 'custom') state.isCustom = true;
      else { state.isCustom = false; state.amount = Number(amountBtn.dataset.amount); }
      render();
      if (state.isCustom) root.querySelector('#custom-amount-input')?.focus();
      return;
    }
    const methodBtn = e.target.closest('[data-method]'); if (methodBtn) { state.method = methodBtn.dataset.method; return renderRightPanel(); }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const text = copyBtn.dataset.copy;
      try { await navigator.clipboard.writeText(text); } catch { const tmp = document.createElement('textarea'); tmp.value = text; document.body.append(tmp); tmp.select(); document.execCommand('copy'); tmp.remove(); }
      const prev = copyBtn.textContent;
      copyBtn.textContent = tr('donate.copied');
      copyBtn.classList.add('btn--copy-done');
      setTimeout(() => { copyBtn.textContent = prev; copyBtn.classList.remove('btn--copy-done'); }, 1500);
    }
  });
  root.addEventListener('input', e => { if (e.target.id === 'custom-amount-input') { state.customValue = e.target.value; renderRightPanel(); } });
  render();
  window.addEventListener('langchange', render);
}

function renderContact(root) {
  const topics = [
    ['adoption', 'contact.topic.adoption'],
    ['care', 'contact.topic.care'],
    ['volunteer', 'contact.topic.volunteer'],
    ['other', 'contact.topic.other']
  ];
  let activeTopic = 'adoption';

  function renderForm() {
    return `
      <h2>${tr('contact.form.title')}</h2>
      <form id="contact-form" class="contact-form">
        <div class="contact-topics">
          <span class="contact-topics__label">${tr('contact.form.topic')}</span>
          <div class="contact-topics__list" role="group" aria-label="${tr('contact.form.topic')}">
            ${topics.map(([id, key]) => `
              <button type="button" class="contact-topic ${activeTopic === id ? 'contact-topic--active' : ''}" data-topic="${id}" aria-pressed="${activeTopic === id}">
                ${tr(key)}
              </button>
            `).join('')}
          </div>
        </div>
        <input type="text" name="name" placeholder="${tr('contact.form.name')}" aria-label="${tr('contact.form.name')}" required>
        <input type="email" name="email" placeholder="${tr('contact.form.email')}" aria-label="${tr('contact.form.email')}" required>
        <textarea name="message" rows="5" placeholder="${tr('contact.form.message')}" aria-label="${tr('contact.form.message')}" required></textarea>
        <div class="contact-form__footer">
          <button type="submit" class="btn btn--blue-pill">${tr('contact.form.send')}</button>
        </div>
      </form>
    `;
  }

  root.innerHTML = `
    <div class="contact-layout">
      <section class="contact-info">
        <h1 class="section-title">${tr('contact.title')}</h1>

        <a href="tel:124299241" class="contact-card">
          <span class="contact-card__icon contact-card__icon--red" aria-hidden="true">T</span>
          <span class="contact-card__body">
            <span class="contact-card__label">${tr('contact.phone')}</span>
            <strong class="contact-card__value">12 429 92 41</strong>
          </span>
        </a>

        <a href="mailto:kontakt@pawmatch.pl" class="contact-card">
          <span class="contact-card__icon contact-card__icon--blue" aria-hidden="true">@</span>
          <span class="contact-card__body">
            <span class="contact-card__label">${tr('contact.email')}</span>
            <strong class="contact-card__value">kontakt@pawmatch.pl</strong>
          </span>
        </a>

        <div class="contact-card">
          <span class="contact-card__icon contact-card__icon--green" aria-hidden="true">A</span>
          <span class="contact-card__body">
            <span class="contact-card__label">${tr('contact.address')}</span>
            <strong class="contact-card__value">ul. Tyniecka 190, 30-376 Kraków</strong>
          </span>
        </div>

        <div class="contact-hours">
          <strong class="contact-hours__title">${tr('contact.hours.title')}</strong>
          <div class="contact-hours__row">
            <span>${tr('contact.hours.daily')}</span>
            <strong>7:00 – 19:00</strong>
          </div>
          <div class="contact-hours__row">
            <span>${tr('contact.hours.emergency')}</span>
            <strong>${tr('contact.hours.247')}</strong>
          </div>
        </div>

        <a href="behavior.html" class="btn btn--blue-pill contact-behavior-btn">
          ${tr('contact.behaviorBtn')}
        </a>
      </section>

      <section class="contact-form-panel" id="contact-form-box">
        ${renderForm()}
      </section>

      <section class="contact-map-panel" aria-label="Mapa dojazdu">
        <iframe
          class="contact-map__iframe"
          title="PawMatch — ul. Tyniecka 190, 30-376 Kraków"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=ul.%20Tyniecka%20190%2C%2030-376%20Krak%C3%B3w&t=&z=14&ie=UTF8&iwloc=&output=embed">
        </iframe>
        <a class="contact-map__badge" href="https://www.google.com/maps/search/?api=1&query=ul.+Tyniecka+190,+30-376+Kraków" target="_blank" rel="noopener">
          Kraków · Google Maps ↗
        </a>
      </section>
    </div>
  `;

  const box = root.querySelector('#contact-form-box');
  box.addEventListener('click', e => {
    const topicBtn = e.target.closest('[data-topic]');
    if (topicBtn) {
      activeTopic = topicBtn.dataset.topic;
      box.querySelectorAll('[data-topic]').forEach(btn => {
        const active = btn.dataset.topic === activeTopic;
        btn.classList.toggle('contact-topic--active', active);
        btn.setAttribute('aria-pressed', active);
      });
    }
    if (e.target.closest('#contact-reset')) {
      box.innerHTML = renderForm();
    }
  });

  box.addEventListener('submit', e => {
    e.preventDefault();
    box.innerHTML = `
      <div class="contact-sent">
        <h2>${tr('contact.form.sentTitle')}</h2>
        <p>${tr('contact.form.sentText')}</p>
        <button type="button" id="contact-reset" class="btn btn--blue-pill">${tr('contact.form.sendAnother')}</button>
      </div>
    `;
  });
}

const pages = { adopt: renderCatalog, animal: renderAnimal, application: renderApplication, match: renderMatch, behavior: renderBehavior, donate: renderDonate, contact: renderContact };
Object.entries(pages).forEach(([id, render]) => {
  const root = document.getElementById(`${id}-page`);
  if (root) {
    render(root);
    if (id !== 'donate') window.addEventListener('langchange', () => render(root));
  }
});