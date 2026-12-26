// Page-specific rendering and local prototype flows.
const params = new URLSearchParams(location.search);
const animal = ANIMALS_DATA.find(item => item.id === params.get('animal'));
const fromMatch = params.get('from') === 'match';
const profileUrl = (item, match = false) => `${ROUTES.animal}?animal=${item.id}${match ? '&from=match' : ''}`;
const readAnswers = () => { try { return JSON.parse(sessionStorage.getItem('pawmatch.answers') || '{}'); } catch { return {}; } };
const saveAnswers = answers => sessionStorage.setItem('pawmatch.answers', JSON.stringify(answers));
const heading = (title, subtitle = '') => `<h1 class="section-title">${title}</h1><p class="page__intro">${subtitle}</p>`;
const options = values => values.map(value => `<option>${value}</option>`).join('');
const banner = item => `<div class="animal-card__banner animal-card__banner--${item.theme}"><img src="assets/images/${item.id}-0.webp" alt="${item.name}" loading="lazy"></div>`;
const card = (item, match = false, score = null) => `<article class="animal-card"><a href="${profileUrl(item, match)}"><span class="species-tag">${item.species}</span>${banner(item)}</a><div class="animal-card__body"><h2>${item.name}</h2><p>${item.shortMeta} · ${item.breed}</p><p>${item.description}</p>${score === null ? '' : score < 0 ? '<p class="warning">Dopasowanie niepewne — brakuje danych.</p>' : `<strong class="match-score">Dopasowanie: ${score}%</strong>`}<a class="btn btn--outline-primary" href="${profileUrl(item, match)}">Więcej</a></div></article>`;
const field = (label, name, type = 'text') => `<label>${label}<input name="${name}" type="${type}" required></label>`;
const question = (q, answers = {}) => `<fieldset><legend>${q.label}</legend><div class="choices">${q.options.map((label, i) => `<label class="choice"><input type="radio" name="${q.key}" value="${i}" required ${String(answers[q.key]) === String(i) ? 'checked' : ''}><span>${label}</span></label>`).join('')}</div></fieldset>`;
const formData = form => Object.fromEntries(new FormData(form));
const back = (url, label) => `<a class="section-link" href="${url}">← ${label}</a>`;
function missing(root) { root.innerHTML = heading('Nie znaleziono zwierzaka') + back(ROUTES.adopt, 'Wróć do katalogu'); }

// Catalog filters are combined; breed choices depend on species.
function renderCatalog(root) {
  const groups = [['species','Gatunek',['Pies','Kot','Inne']],['ageGroup','Wiek',['Szczenię / kocię','Dorosły','Senior']],['gender','Płeć',['samiec','samica']],['size','Rozmiar',['Mały','Średni','Duży']],['activity','Aktywność',['Spokojny','Umiarkowany','Energiczny']]];
  const chips = (key, label, values) => `<fieldset><legend>${label}</legend><div class="filter-chips">${values.map(value => `<label class="choice"><input type="checkbox" name="${key}" value="${value}"><span>${value.charAt(0).toUpperCase()+value.slice(1)}</span></label>`).join('')}</div></fieldset>`;
  root.innerHTML = `<div class="split catalog-layout"><aside class="panel"><h2>Filtry</h2><form id="filters"><label>Szukaj<input name="search" placeholder="Imię zwierzaka"></label>${chips(...groups[0])}<div id="breed-filters" hidden></div>${groups.slice(1).map(group=>chips(...group)).join('')}<button class="section-link filter-reset" type="reset">Wyczyść filtry</button></form></aside><section><div class="catalog-heading"><h1>Zwierzaki do adopcji</h1><p id="count" role="status"></p></div><div class="catalog-grid" id="catalog"></div></section></div>`;
  const form = root.querySelector('form');
  const selected = key => new FormData(form).getAll(key);
  function breeds() {
    const species = selected('species'), previous = selected('breed');
    const panel = root.querySelector('#breed-filters');
    panel.hidden = !species.length;
    panel.innerHTML = species.length ? chips('breed','Rasa', [...new Set(ANIMALS_DATA.filter(a=>species.includes(a.species)).map(a=>a.breed))]) : '';
    panel.querySelectorAll('input').forEach(input=>input.checked=previous.includes(input.value));
  }
  function update() {
    const search = form.elements.search.value.toLowerCase().trim();
    const items = ANIMALS_DATA.filter(a=>a.name.toLowerCase().includes(search) && [...groups.map(g=>g[0]),'breed'].every(key=>!selected(key).length || selected(key).includes(a[key])));
    root.querySelector('#count').textContent = `Znaleziono: ${items.length}`;
    root.querySelector('#catalog').innerHTML = items.map(a=>card(a)).join('') || '<p>Brak wyników. Zmień filtry.</p>';
  }
  form.addEventListener('input', e=>{if(e.target.name==='species') breeds(); update();});
  form.addEventListener('reset',()=>setTimeout(()=>{breeds();update();},0));
  breeds(); update();
}
function renderAnimal(root) {
  if (!animal) return missing(root);
  const details = animal.profile;
  const scenes = ['Portret', 'Zabawa', 'Drzemka', 'Na co dzień'];
  const traits = ['Energia', 'Stosunek do dzieci', 'Inne zwierzęta', 'Zdrowie'];

  root.innerHTML = `
    <div class="profile-breadcrumb">${back(fromMatch ? 'match.html?results=1' : ROUTES.adopt, fromMatch ? 'Wyniki Match' : 'Zwierzaki do adopcji')} / ${animal.species} / <strong>${animal.name}</strong></div>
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
        <p class="profile-meta">${animal.species === 'Inne' ? 'Królik' : animal.species}, ${animal.gender}, ${animal.age}, ${animal.fullMeta.split(', ').pop()}, w schronisku od: ${details.stay}</p>
        <p class="profile-meta">Rasa: ${animal.breed}</p>
        <div class="profile-tags">${details.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <p class="profile-description">${details.description}</p>
        <div class="profile-traits">
          ${traits.map((label, i) => {
            const [value, text] = details.traits[i];
            return `<div class="profile-trait"><strong>${label}</strong><meter min="0" max="100" value="${value}" aria-label="${label}: ${text}"></meter><span>${text}</span></div>`;
          }).join('')}
        </div>
        <div class="choices profile-actions">
          <a class="btn btn--primary" href="application.html?animal=${animal.id}${fromMatch ? '&from=match' : ''}">Wypełnij formularz adopcyjny</a>
          <a class="btn btn--outline-primary" href="behavior.html?animal=${animal.id}">Umów spotkanie</a>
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
function matchScore(item, answers) { if (MATCH_QUESTIONS.some(q => !Number.isInteger(item[q.key]))) return -1; return Math.round(100 * MATCH_QUESTIONS.reduce((sum,q) => { const diff = Number(answers[q.key]) - item[q.key]; return sum + (q.key === 'energy' ? 1 - Math.abs(diff)/2 : diff >= 0 ? 1 : 1 + diff/2); },0)/MATCH_QUESTIONS.length); }
function renderMatch(root) {
  let answers = readAnswers();
  function results() { const ranked = ANIMALS_DATA.map(a => ({a, score: matchScore(a,answers)})).sort((a,b) => b.score-a.score); root.innerHTML = heading('Propozycje dopasowane do Ciebie','Wyniki mają charakter orientacyjny.') + `<div class="split"><aside class="panel"><h2>Twoje odpowiedzi</h2>${MATCH_QUESTIONS.map(q => `<p>${q.label}<br><strong>${q.options[answers[q.key]]}</strong></p>`).join('')}<button class="btn btn--outline-primary" id="edit">Zmień odpowiedzi</button><button class="btn btn--outline-primary" id="restart">Rozpocznij od nowa</button></aside><section><label>Gatunek<select id="result-species">${options(['Wszystkie','Pies','Kot','Inne'])}</select></label><div id="match-warning" role="status"></div><div class="catalog-grid" id="results"></div></section></div>`; const draw = () => { const selected = ranked.filter(x => root.querySelector('#result-species').value === 'Wszystkie' || x.a.species === root.querySelector('#result-species').value); root.querySelector('#match-warning').innerHTML = selected.some(x=>x.score>=70) ? '' : '<div class="warning">Brak wysokich dopasowań (70%). Poniżej pokazujemy najbliższe propozycje. Zmień odpowiedzi lub <a href="adopt.html">zobacz katalog</a>.</div>'; root.querySelector('#results').innerHTML = ranked.filter(x => root.querySelector('#result-species').value === 'Wszystkie' || x.a.species === root.querySelector('#result-species').value).map(x => card(x.a,true,x.score)).join(''); }; root.querySelector('#result-species').onchange = draw; root.querySelector('#edit').onclick = quiz; root.querySelector('#restart').onclick = () => { answers = {}; saveAnswers(answers); quiz(); }; draw(); }
  function quiz() { root.innerHTML = heading('Dopasuj zwierzaka do swojego stylu życia','Odpowiedz na kilka pytań, aby poznać pasujących podopiecznych.') + `<div class="profile"><form id="quiz" novalidate><div id="quiz-error" role="alert"></div><progress max="5" value="0"></progress><p id="progress-label"></p>${MATCH_QUESTIONS.map(q => question(q,answers)).join('')}<div class="choices"><button class="btn btn--primary">Zobacz propozycje</button><button type="button" id="clear" class="btn btn--outline-primary">Wyczyść odpowiedzi</button></div></form><aside class="panel"><h2>Jak działa Match?</h2><p>Porównujemy Twoje odpowiedzi z potrzebami zwierząt. Wynik nie jest gwarancją udanej adopcji.</p></aside></div>`; const form = root.querySelector('form'); const progress = () => { const n = Object.keys(formData(form)).length; root.querySelector('progress').value=n; root.querySelector('#progress-label').textContent=`Uzupełniono ${n} z 5 pytań`; }; form.onchange=progress; form.onsubmit=e=>{e.preventDefault(); const missing = MATCH_QUESTIONS.filter(q=>!formData(form)[q.key]); form.querySelectorAll("fieldset").forEach((el,i)=>el.classList.toggle("invalid-group",missing.includes(MATCH_QUESTIONS[i]))); root.querySelector("#quiz-error").textContent=missing.length ? "Odpowiedz na wszystkie pytania. Brakuje: "+missing.map(q=>q.label).join(" ") : ""; if(missing.length){form.querySelector(".invalid-group input").focus();return;} answers=formData(form); saveAnswers(answers); results();}; root.querySelector('#clear').onclick=()=>{answers={};saveAnswers(answers);quiz();}; progress(); }
  if (params.has('results') && MATCH_QUESTIONS.every(q => answers[q.key] !== undefined)) results(); else quiz();
}
// Review and confirmation are simulated; no personal data leaves the page.
function reviewForm(root, form, title, returnUrl) {
  form.onsubmit = e => { e.preventDefault(); const data = formData(form); const review = document.createElement('section'); review.className='panel review'; review.innerHTML=`<h2>${title} — sprawdź dane</h2><dl></dl><div class="choices"><button class="btn btn--primary" id="confirm">Potwierdź zgłoszenie</button><button class="btn btn--outline-primary" id="edit-form">Popraw dane</button></div>`; const labels={name:'Imię i nazwisko',email:'E-mail',phone:'Telefon',species:'Gatunek',pet:'Imię zwierzęcia',reason:'Powód konsultacji',date:'Preferowany termin',notes:'Uwagi',consent:'Zgoda'}; Object.entries(data).forEach(([key,value])=>{const q=MATCH_QUESTIONS.find(q=>q.key===key); const dt=document.createElement('dt'), dd=document.createElement('dd');dt.textContent=q?.label || labels[key] || key;dd.textContent=q ? q.options[value] : value;review.querySelector('dl').append(dt,dd);}); form.hidden=true;form.after(review);review.querySelector('#edit-form').onclick=()=>{review.remove();form.hidden=false;};review.querySelector('#confirm').onclick=()=>{root.innerHTML=`<section class="panel success"><h1>Dziękujemy!</h1><p>Twoje zgłoszenie zostało przyjęte. Skontaktujemy się z Tobą w celu ustalenia dalszych kroków.</p><a class="btn btn--primary" href="${returnUrl}">Wróć do strony głównej</a><a class="btn btn--outline-primary" href="behavior.html?return=1">Potrzebuję pomocy po adopcji</a></section>`;}; };
}
function renderApplication(root) {
  if (!animal) return missing(root); const answers=fromMatch ? readAnswers() : {};
  root.innerHTML=back(profileUrl(animal,fromMatch),'Profil zwierzaka')+`<div class="split"><aside class="panel">${banner(animal)}<h2>${animal.name}</h2><p>${animal.shortMeta}</p><p>1. Dane kontaktowe<br>2. Warunki opieki<br>3. Sprawdzenie danych</p></aside><section>${heading('Formularz zgłoszeniowy do adopcji','Wypełnij dane potrzebne do rozmowy z pracownikiem.')}${fromMatch ? '<p class="notice">Odpowiedzi z Match zostały przeniesione. Możesz je zmienić.</p>' : ''}<form><h2>Dane kontaktowe</h2><div class="fields">${field('Imię i nazwisko','name')}${field('Telefon','phone','tel')}${field('E-mail','email','email')}</div><h2>Warunki mieszkaniowe i opieka</h2>${field('Miasto','city')}${question({key:'alone',label:'Ile godzin zwierzę będzie samo?',options:['Do 4 h','4 do 8 h','Ponad 8 h']})}<fieldset><legend>Domownicy</legend><div class="choices">${['Dzieci','Psy','Koty'].map(x=>`<label class="choice"><input type="checkbox" name="home-${x}" value="Tak"><span>${x}</span></label>`).join('')}</div></fieldset>${MATCH_QUESTIONS.map(q=>question(q,answers)).join('')}<label>Dlaczego chcesz adoptować ${animal.name}?<textarea name="notes"></textarea></label><label class="consent"><input type="checkbox" name="consent" value="Tak" required> Wyrażam zgodę na przetwarzanie moich danych osobowych w celu rozpatrzenia zgłoszenia adopcyjnego.</label><div class="choices"><button class="btn btn--primary">Sprawdź zgłoszenie</button><a class="btn btn--outline-primary" href="${profileUrl(animal,fromMatch)}">Anuluj</a></div></form></section></div>`; reviewForm(root,root.querySelector('form'),'Adopcja',ROUTES.home);
}
function renderBehavior(root) {
  root.innerHTML=back('index.html','Strona główna')+heading('Zgłoszenie konsultacji behawioralnej','Zajmie to około 5 minut. Pola oznaczone * są wymagane.')+`<div class="behavior-layout"><form><h2>1. Informacje o zwierzaku</h2>${question({key:'species',label:'Rodzaj zwierzęcia *',options:['Pies','Kot','Inne']}).replaceAll('value="0"','value="Pies"').replaceAll('value="1"','value="Kot"').replaceAll('value="2"','value="Inne"')}<div class="fields">${field('Imię zwierzaka *','pet')}${field('Wiek *','age')}<label>Rasa lub typ<input name="breed"></label></div><h2>2. Opis problemu</h2><div class="fields"><label>Rodzaj problemu *<select name="reason">${options(['Agresja','Lęk','Niszczenie','Załatwianie się','Adaptacja po adopcji','Rozważam zwrot zwierzęcia','Nie wiem','Inne'])}</select></label><label>Od kiedy trwa problem? *<select name="duration">${options(['Od kilku dni','Od kilku tygodni','Od kilku miesięcy'])}</select></label></div><label>Opisz sytuację *<textarea name="notes" required minlength="50" placeholder="Co robi zwierzę, kiedy i jak często?"></textarea></label><p id="note-count" role="status">0 / minimum 50 znaków</p><label class="consent"><input type="checkbox" name="health"> Zwierzę ma również objawy zdrowotne</label><label class="consent"><input type="checkbox" name="urgent"> Sytuacja pilna (np. duszności, drgawki, poważny uraz)</label><div id="urgent-warning" role="alert"></div><h2>3. Dane kontaktowe i termin</h2><div class="fields">${field('Imię i nazwisko *','name')}${field('Telefon *','phone','tel')}${field('E-mail *','email','email')}<label>Preferowana data<input type="date" name="date"></label><label>Godzina<select name="hour">${options(['09:00','10:00','11:00','12:00','14:00','15:00','16:00'])}</select></label></div><label class="consent"><input type="checkbox" name="consent" required> Wyrażam zgodę na przetwarzanie moich danych osobowych w celu umówienia konsultacji behawioralnej. *</label><div class="choices"><button class="btn btn--primary">Wyślij zgłoszenie</button><a class="btn btn--outline-primary" href="index.html">Anuluj</a></div></form><aside class="panel info-panel"><h2>Jak to działa?</h2><p>1. Opisujesz problem.<br>2. Pracownik ocenia, jakiej pomocy potrzeba.<br>3. Ustalasz dalsze kroki.</p><div class="error-box"><strong>Sytuacja pilna?</strong><p>Nie czekaj na konsultację behawioralną. Skontaktuj się z weterynarzem dyżurnym.</p></div><div class="illustration">Opiekun ze zwierzakiem</div></aside></div>`;
  const form=root.querySelector('form'), e=form.elements;
  if(animal){e.pet.value=animal.name;e.species.value=animal.species;e.age.value=animal.age;e.breed.value=animal.breed;}
  if(params.has('return'))e.reason.value='Rozważam zwrot zwierzęcia';
  const now=new Date(); e.date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  e.notes.oninput=()=>{const n=e.notes.value.trim().length;root.querySelector('#note-count').textContent=`Wpisano ${n} / minimum 50 znaków`;e.notes.setCustomValidity(n<50?'Podaj co najmniej 50 znaków.':'');};
  e.urgent.onchange=()=>{root.querySelector('#urgent-warning').innerHTML=e.urgent.checked?'<div class="error-box">PILNE — skontaktuj się natychmiast z weterynarzem. Nie czekaj na wizytę.</div>':'';form.querySelector('button[type=submit],button:not([type])').disabled=e.urgent.checked;};
  function outcome(title, text, kind, actions=[]){let panel=root.querySelector('#outcome');if(panel)panel.remove();panel=document.createElement('section');panel.id='outcome';panel.className='panel success '+kind;panel.innerHTML=`<h1>${title}</h1><p>${text}</p><div class="choices"></div><a class="btn btn--outline-primary" href="index.html">Wróć do strony głównej</a>`;actions.forEach(([label,fn])=>{const btn=document.createElement('button');btn.className='btn btn--primary';btn.textContent=label;btn.onclick=fn;panel.querySelector('.choices').append(btn);});form.hidden=true;form.after(panel);panel.scrollIntoView({block:'start'});}
  const edit=()=>{root.querySelector('#outcome')?.remove();form.hidden=false;};
  form.onsubmit=event=>{event.preventDefault();if(e.urgent.checked)return;if(e.health.checked)return outcome('Zalecamy konsultację weterynaryjną','Objawy zdrowotne wymagają oceny weterynarza. Formularz nie stawia diagnozy.','info-panel',[['Wróć do formularza',edit]]);if(e.reason.value==='Nie wiem'||e.reason.value==='Inne')return outcome('Potrzebna dodatkowa ocena','Pracownik powinien ustalić, jaka pomoc jest potrzebna.','info-panel',[['Wyślij zgłoszenie do oceny',()=>outcome('Dziękujemy','Zgłoszenie zostało przekazane do oceny.','')],['Popraw opis',edit]]);if(e.date.value&&(new Date(e.date.value+'T12:00').getDay()===0||e.hour.value==='12:00'))return outcome('Brak wolnych terminów','Brak wolnych terminów w wybranym czasie. Wybierz inny termin.','warning',[['Zobacz inne terminy',edit],['Lista oczekujących',()=>outcome('Lista oczekujących','Twoje zgłoszenie zostało dodane do listy oczekujących.','')]]);outcome('Wizyta u behawiorysty — podsumowanie',e.date.value?'Preferowany termin: '+e.date.value+' o '+e.hour.value+'.':'Termin do ustalenia z pracownikiem.','',[['Zmień termin',edit],['Odwołaj zgłoszenie',()=>outcome('Zgłoszenie odwołane','Twoje zgłoszenie zostało anulowane.','')]]);};
}
function renderDonate(root) {
  const pets = DONATION_CONFIG.petIds
    .map(id => ANIMALS_DATA.find(a => a.id === id))
    .filter(Boolean);

  const state = {
    goal: 'general',      // 'general' | 'animal'
    petId: pets[0]?.id || 'burek',
    frequency: 'once',    // 'once' | 'monthly'
    amount: 50,
    isCustom: false,
    customValue: '',
    method: 'transfer'    // 'transfer' | 'qr' | 'tax'
  };

  const getSelectedPet = () => pets.find(p => p.id === state.petId) || pets[0];
  const getActiveAmount = () => {
    const val = state.isCustom ? Number(state.customValue) : state.amount;
    return Number.isFinite(val) && val > 0 ? val : 0;
  };
  const getTransferTitle = () => {
    const base = state.goal === 'animal'
      ? `Darowizna na leczenie: ${getSelectedPet().name}`
      : 'Darowizna na utrzymanie zwierząt';
    return state.frequency === 'monthly' ? `${base} (comiesięczna)` : base;
  };
  const getTaxGoal = () => (
    state.goal === 'animal'
      ? `Leczenie: ${getSelectedPet().name}`
      : 'Utrzymanie zwierząt'
  );

  // Decorative QR code SVG matching the wireframe
  const qrSvg = `
    <svg class="donate-qr__svg" viewBox="0 0 120 120" role="img" aria-label="Kod QR do płatności">
      <rect width="120" height="120" fill="#ffffff" rx="8"/>
      <g fill="#111827">
        <path d="M10 10h34v34H10zm6 6v22h22V16zm6 6h10v10H22z"/>
        <path d="M76 10h34v34H76zm6 6v22h22V16zm6 6h10v10H88z"/>
        <path d="M10 76h34v34H10zm6 6v22h22V82zm6 6h10v10H22z"/>
        <rect x="52" y="10" width="8" height="8"/><rect x="64" y="16" width="6" height="12"/>
        <rect x="52" y="26" width="10" height="8"/><rect x="52" y="40" width="8" height="10"/>
        <rect x="10" y="52" width="12" height="8"/><rect x="28" y="52" width="8" height="8"/>
        <rect x="42" y="52" width="16" height="8"/><rect x="64" y="48" width="10" height="12"/>
        <rect x="80" y="52" width="12" height="8"/><rect x="98" y="52" width="12" height="10"/>
        <rect x="18" y="64" width="14" height="6"/><rect x="48" y="66" width="12" height="8"/>
        <rect x="68" y="66" width="10" height="10"/><rect x="84" y="66" width="10" height="8"/>
        <rect x="52" y="80" width="8" height="12"/><rect x="64" y="82" width="12" height="8"/>
        <rect x="82" y="80" width="12" height="12"/><rect x="100" y="76" width="10" height="14"/>
        <rect x="52" y="98" width="14" height="12"/><rect x="72" y="96" width="10" height="14"/>
        <rect x="88" y="98" width="22" height="12"/>
      </g>
    </svg>`;

  function copyRow(label, value, copyable = true) {
    return `
      <div class="donate-card">
        <div class="donate-card__content">
          <span class="donate-card__label">${label}</span>
          <strong class="donate-card__value">${value}</strong>
        </div>
        ${copyable ? `<button type="button" class="btn btn--copy" data-copy="${value.replace(/"/g, '&quot;')}">Kopiuj</button>` : ''}
      </div>`;
  }

  function renderRightPanel() {
    const amount = getActiveAmount();
    const amountText = amount > 0
      ? `${amount} zł${state.frequency === 'monthly' ? ' / mies.' : ''}`
      : 'wpisz kwotę';

    let body = '';
    if (state.method === 'transfer') {
      body = `
        <div class="donate-card donate-card--summary">
          <span>Twoja darowizna: <strong>${amountText}</strong></span>
        </div>
        ${copyRow('Odbiorca', DONATION_CONFIG.recipient)}
        ${copyRow('Numer konta', DONATION_CONFIG.iban)}
        ${copyRow('Tytuł przelewu', getTransferTitle())}
      `;
    } else if (state.method === 'qr') {
      body = `
        <div class="donate-card donate-card--summary">
          <span>Twoja darowizna: <strong>${amountText}</strong></span>
        </div>
        <div class="donate-qr">
          <div class="donate-qr__box">${qrSvg}</div>
          <div class="donate-qr__info">
            <h3>Zeskanuj i zapłać</h3>
            <p>Otwórz aplikację bankową, wybierz „Płać kodem QR” i zeskanuj kod. Kwota i tytuł wypełnią się same.</p>
            <p class="donate-qr__note">Kod jest generowany dla wybranej kwoty i celu.</p>
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="donate-card donate-tax-hero">
          <strong class="donate-tax-hero__percent">1,5%</strong>
          <p>Przekaż część swojego podatku dochodowego. Nic nie dopłacasz, to nie zmienia kwoty podatku.</p>
        </div>
        ${copyRow('Organizacja', DONATION_CONFIG.organization, false)}
        ${copyRow('Numer KRS', DONATION_CONFIG.krs)}
        ${copyRow('Cel szczegółowy (opcjonalnie)', getTaxGoal())}
        <ol class="donate-steps">
          <li><span>1</span><p><strong>Wpisz KRS</strong> w rocznym zeznaniu podatkowym (PIT) w rubryce o 1,5% dla OPP.</p></li>
          <li><span>2</span><p><strong>Wpisz kwotę</strong> wyliczoną w zeznaniu i dodaj cel szczegółowy.</p></li>
        </ol>
      `;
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
    root.innerHTML = `
      <div class="donate-layout">
        <section class="donate-config">
          ${heading('Wesprzyj nasze zwierzaki', 'Każda kwota ma znaczenie. Wybierz cel, rodzaj wpłaty i kwotę.')}

          <div class="donate-group">
            <h2 class="donate-group__title">Cel darowizny</h2>
            <div class="donate-grid-2">
              <button type="button" class="donate-option ${state.goal === 'general' ? 'donate-option--active' : ''}" data-goal="general" aria-pressed="${state.goal === 'general'}">
                <strong>Ogólne utrzymanie</strong>
                <span>Karma, opieka, schronienie</span>
              </button>
              <button type="button" class="donate-option ${state.goal === 'animal' ? 'donate-option--active' : ''}" data-goal="animal" aria-pressed="${state.goal === 'animal'}">
                <strong>Leczenie konkretnego zwierzaka</strong>
                <span>Zbiórka na zabieg lub terapię</span>
              </button>
            </div>

            <div class="donate-pets" ${state.goal === 'animal' ? '' : 'hidden'}>
              <span class="donate-pets__label">Wybierz zwierzaka:</span>
              <div class="donate-pets__list">
                ${pets.map(pet => `
                  <button type="button" class="donate-pet-pill ${state.petId === pet.id ? 'donate-pet-pill--active' : ''}" data-pet="${pet.id}" aria-pressed="${state.petId === pet.id}">
                    ${pet.name}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="donate-group">
            <h2 class="donate-group__title">Rodzaj wpłaty</h2>
            <div class="donate-grid-2">
              <button type="button" class="donate-option ${state.frequency === 'once' ? 'donate-option--active' : ''}" data-frequency="once" aria-pressed="${state.frequency === 'once'}">
                <strong>Jednorazowa</strong>
                <span>Wpłacam raz</span>
              </button>
              <button type="button" class="donate-option ${state.frequency === 'monthly' ? 'donate-option--active' : ''}" data-frequency="monthly" aria-pressed="${state.frequency === 'monthly'}">
                <strong>Comiesięczna</strong>
                <span>Regularne wsparcie</span>
              </button>
            </div>
          </div>

          <div class="donate-group">
            <h2 class="donate-group__title">Kwota</h2>
            <div class="donate-amounts">
              ${DONATION_CONFIG.amounts.map(val => `
                <button type="button" class="donate-amount ${!state.isCustom && state.amount === val ? 'donate-option--active' : ''}" data-amount="${val}" aria-pressed="${!state.isCustom && state.amount === val}">
                  ${val} zł
                </button>
              `).join('')}
              <button type="button" class="donate-amount ${state.isCustom ? 'donate-option--active' : ''}" data-amount="custom" aria-pressed="${state.isCustom}">
                Inna kwota
              </button>
            </div>
            <div class="donate-custom" ${state.isCustom ? '' : 'hidden'}>
              <label for="custom-amount-input">Wpisz własną kwotę (zł)</label>
              <input id="custom-amount-input" type="number" min="1" step="1" placeholder="np. 75" value="${state.customValue}">
            </div>
          </div>
        </section>

        <aside class="panel info-panel donate-panel" aria-label="Szczegóły płatności">
          <div class="donate-tabs" role="tablist">
            <button type="button" role="tab" class="donate-tab" data-method="transfer">Przelew tradycyjny</button>
            <button type="button" role="tab" class="donate-tab" data-method="qr">Kod QR</button>
            <button type="button" role="tab" class="donate-tab" data-method="tax">1,5% podatku</button>
          </div>
          <div id="donate-panel-body" class="donate-panel__body"></div>
        </aside>
      </div>
    `;

    renderRightPanel();
  }

  root.addEventListener('click', async e => {
    const goalBtn = e.target.closest('[data-goal]');
    if (goalBtn) {
      state.goal = goalBtn.dataset.goal;
      return render();
    }

    const petBtn = e.target.closest('[data-pet]');
    if (petBtn) {
      state.petId = petBtn.dataset.pet;
      return render();
    }

    const freqBtn = e.target.closest('[data-frequency]');
    if (freqBtn) {
      state.frequency = freqBtn.dataset.frequency;
      return render();
    }

    const amountBtn = e.target.closest('[data-amount]');
    if (amountBtn) {
      if (amountBtn.dataset.amount === 'custom') {
        state.isCustom = true;
      } else {
        state.isCustom = false;
        state.amount = Number(amountBtn.dataset.amount);
      }
      render();
      if (state.isCustom) root.querySelector('#custom-amount-input')?.focus();
      return;
    }

    const methodBtn = e.target.closest('[data-method]');
    if (methodBtn) {
      state.method = methodBtn.dataset.method;
      return renderRightPanel();
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const text = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Fallback for non-HTTPS local preview
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.append(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Skopiowano!';
      copyBtn.classList.add('btn--copy-done');
      setTimeout(() => {
        copyBtn.textContent = prev;
        copyBtn.classList.remove('btn--copy-done');
      }, 1500);
    }
  });

  root.addEventListener('input', e => {
    if (e.target.id === 'custom-amount-input') {
      state.customValue = e.target.value;
      renderRightPanel();
    }
  });

  render();
}
const pages = {adopt:renderCatalog, animal:renderAnimal, application:renderApplication, match:renderMatch, behavior:renderBehavior, donate:renderDonate};
Object.entries(pages).forEach(([id,render])=>{const root=document.getElementById(`${id}-page`);if(root)render(root);});

