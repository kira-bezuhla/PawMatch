# PawMatch — Interactive Web Prototype

Interactive front-end prototype for **PawMatch**, an animal shelter and pet adoption platform. Built with vanilla HTML, CSS, and JavaScript based on Miro wireframes to validate user flows, layout structure, and interactivity without a backend.

---

## Project Structure

```text
PawMatch/
├── README.md           # Project documentation and development conventions
├── index.html          # Home page (emergency bar, hero, featured pets, quick actions)
├── adopt.html          # Searchable pet adoption catalog and filters
├── animal.html         # Shared animal profile, gallery and characteristic meters
├── application.html    # Adoption application, review and confirmation
├── match.html          # Match questionnaire and ranked compatibility results
├── behavior.html       # Behavioral consultation form and outcome screens
├── donate.html         # Donations (bank transfer, ZBP QR code, 1.5% tax)
├── contact.html        # Contact details, opening hours, message form and map
├── css/
│   ├── reset.css       # Browser default style reset
│   ├── variables.css   # Global design tokens
│   └── style.css       # Shared components, page layouts and responsive styles
├── js/
    ├── i18n.js         # Client-side PL/EN translations and language switcher
│   ├── data.js         # Animal dataset, profile details, routes and shared questions
│   ├── main.js         # Featured animal rendering and shared placeholder handlers
│   └── flows.js        # Catalog, profiles, Match, forms and exception handling
└── assets/
    ├── icons/          # Reserved for SVG icons and UI graphics
    └── images/         # Brand logo/favicon, shelter hero photos (.jpeg) and pet photos (.webp)
```

---

## Pages & User Flows

### `index.html` — Home Page
- Emergency hotline, navigation with PL/EN switcher, hero banner with rotating shelter photography and quick actions.
- Direct links to the adoption catalog and Match questionnaire.
- Horizontal animal carousel displaying all animals with prev/next controls, photo rotation and links to individual profiles.
- Quick actions include behavioral consultation, donations, nearby shelters info and volunteering placeholder.

### `adopt.html` — Adoption Catalog
- Search by animal name and display the current result count.
- Pill-shaped filters for species (Pies, Kot, Inne), breed, age group, gender, size and activity.
- Breed options depend on the selected species. Multiple choices within one group use OR; different groups use AND.
- Clear filters, empty-result handling, photo rotation and responsive animal cards (four columns on large screens).
- Animal banners and profile buttons link to the shared profile page.

### `animal.html` — Animal Profile
- Loads an animal using its ID in the URL, e.g. `animal.html?animal=burek`.
- Displays breed, age, gender, size, shelter stay, health status tags and description.
- Interactive four-photo gallery.
- Characteristic meters for energy, attitude towards children, other animals and health.
- Links to the adoption application and behavioral consultation (with animal details prefilled).
- Returns to the catalog or Match results depending on the entry path; handles unknown animal IDs.

### `application.html` — Adoption Application
- Displays the selected animal alongside the form.
- Collects contact details, city, household information, time alone, care conditions, motivation and personal data consent.
- Reuses answers from Match when reached through a Match result; answers remain editable.
- Validates required fields, displays a review screen and allows corrections before confirmation.
- Provides a link to post-adoption assistance after confirmation.

### `match.html` — Match Questionnaire
- Five questions covering housing, daily care time, activity, experience and monthly budget.
- Progress indicator, missing-answer validation and editable answers.
- Ranked results with percentage scores, species filtering and links to animal profiles.
- All animals are displayed by default, including uncertain matches.
- Supports restarting the questionnaire and returning to previously calculated results.

### `behavior.html` — Behavioral Consultation
- Three sections: animal information, problem description, contact details and preferred appointment time.
- Supports dogs, cats and other animals, including post-adoption difficulties.
- Required personal data consent and minimum 50-character problem description with a live counter.
- Outcome screens for standard requests, unavailable appointments, waiting list, manual assessment and veterinary recommendations.
- Urgent situations display a warning and disable submission. Appointment requests can be edited or cancelled in the interface.

### `donate.html` — Support Us / Donations
- Configurable donation goal (general care or a specific pet's treatment), payment frequency (one-time or monthly) and preset or custom PLN amounts.
- Three live-updating payment tabs: Bank transfer (with one-click copy), QR Code (scannable Polish ZBP-standard QR code generated via qrcode-generator), and 1.5% tax (KRS details and PIT steps).
- Displays a standing-order note on the Bank transfer and QR Code tabs when Monthly is selected, clarifying that recurring transfers must be enabled manually in the banking app.

### `contact.html` — Contact
- Contact cards (phone, email, address), daily opening hours with 24/7 emergency hotline info and a link to behavioral consultation.
- Interactive message form with selectable topics, validation and confirmation state.
- Embedded Google Maps view with a link to open a larger map.

---

## Styling & Architecture Conventions

### 1. CSS Load Order
Every HTML page loads **Plus Jakarta Sans**, the favicon (`assets/images/logo.png`), and stylesheets in the following order inside `<head>`:
1. `css/reset.css` — normalizes browser defaults.
2. `css/variables.css` — defines `:root` custom properties.
3. `css/style.css` — styles shared components and page-specific layouts.

### 2. Design Tokens (`css/variables.css`)
Prefer existing tokens instead of hardcoding new colors, font sizes or border radii:
- **Brand & Actions:** `--color-primary`, `--color-primary-hover`, `--color-primary-soft`, `--color-hero-bg`
- **Emergency / Alerts:** `--color-danger`, `--color-danger-dark`, `--color-danger-soft`
- **Info Panels:** `--color-info-soft`, `--color-info-border`
- **Surfaces & Text:** `--color-bg-page`, `--color-bg-surface`, `--color-border`, `--color-text-main`, `--color-text-muted`
- **Card Placeholder Themes:** `--card-yellow-*`, `--card-peach-*`, `--card-mint-*`
- **Typography & Layout:** `--font-sans`, `--font-size-*`, `--container-max`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`

### 3. Naming Convention
Classes follow a simplified **BEM-like** convention (`block__element--modifier`):
- **Block:** `.animal-card`
- **Element:** `.animal-card__banner`, `.animal-card__body`
- **Modifier:** `.animal-card__banner--yellow`, `.btn--primary`, `.main-nav__link--active`

### 4. Shared Layout
The header, emergency bar, language switcher, buttons and cards use shared styles. All six navigation links stay on one row on desktop and wrap cleanly on narrower screens. Active link highlighting (`main-nav__link--active`) and the subpage *Back to home* link are managed automatically in JavaScript.

---

## JavaScript, i18n & Mock Data

### js/i18n.js
- Supports Polish (`pl`, default) and English (`en`), persisting the choice in `localStorage` (`pawmatch.lang`).
- Injects the PL/EN switcher into the header, translates static markup (`data-i18n`), and exposes `t()`, `tVal()`, and `tAnimal()` for dynamic views.
- Dispatches a `langchange` event so pages re-render immediately without reload.

### `js/data.js`
Acts as a lightweight local database:
- `ANIMALS_DATA`: ten animal objects containing identification, catalog attributes, descriptions, fallback themes and Match requirements.
- `ANIMAL_DETAILS` & `PROFILE_DETAILS`: extended breed, stay, description and characteristic values combined into each animal's `profile` object.
- `MATCH_QUESTIONS`: shared question keys, labels and answer options used by Match and the adoption form.
- `DONATION_CONFIG`: recipient, test IBAN, KRS details, preset amounts and featured pets for treatment donations.
- `ROUTES`: centralized paths for all HTML pages.

When adding an animal, provide a unique ID, catalog attributes, Match requirements a PROFILE_DETAILS entry, four .webp photos (<id>-0.webp to <id>-3.webp), and English translations in js/i18n.js.

### `js/main.js`
- `highlightActiveNav()` & `mountBackHomeLink()` — manage active navigation state and consistent subpage navigation.
- `renderFeaturedAnimals()` — renders the home page animal carousel (#featured-animals-carousel)
- `startHeroRotation()` & `startPhotoRotation()` — rotate shelter hero and pet card photos without flashing.
- `bindPrototypeActions()` — handles placeholder flows (found animal reporting, volunteering) and partner shelter info.

### `js/flows.js`
- `renderCatalog()` — generates filters, cards and search results.
- `renderAnimal()` — renders the selected profile and interactive photo gallery.
- `matchScore()` / `renderMatch()` — calculates compatibility and manages the questionnaire and results.
- `renderApplication()` / `reviewForm()` — generates the adoption form, review and confirmation.
- `renderBehavior()` — manages consultation validation, prefilled fields and outcome screens.
- `renderDonate()` — manages donation configuration, clipboard copy, standing-order notices and dynamic ZBP QR generation.
- `renderContact()` — renders contact cards, message form, confirmation state and embedded map.

### Script Load Order
Scripts are loaded at the bottom of `<body>`: `i18n.js`, `data.js`, `main.js`, followed by `flows.js` on subpages (`donate.html` also loads `qrcode-generator` before `flows.js`).

---

## Match Logic & Session State

Each answer and animal requirement uses an ordinal value from 0 to 2. Housing, time, experience and budget receive full credit when the answer meets or exceeds the requirement; each level below reduces credit by half. Activity uses absolute distance between the answer and the animal's requirement. The five equally weighted scores are averaged, converted to a rounded percentage and sorted in descending order.

If an animal lacks a required attribute, its score is treated as uncertain rather than a percentage. Fafik intentionally lacks the experience attribute to demonstrate this case. If no displayed animal reaches 70%, a low-match notice appears while the available results remain visible.

Completed answers are stored in `sessionStorage` under `pawmatch.answers`. The `from=match` URL parameter preserves the Match entry path and enables prefilling the adoption form. `match.html?results=1` restores results when complete answers are available. Restarting or clearing the questionnaire resets the saved answers.

---

## Exception States & Manual Test Checklist

| Scenario | Expected behavior |
| --- | --- |
| Carousel or catalog animal selected | Shared profile opens with the correct animal ID and gallery |
| PL / EN language switch | All static and dynamic texts update and persist across reloads |
| Navigation between pages | Active underline moves automatically to the current section |
| Species and breed filters selected | Breed choices and result count update |
| No catalog results | Empty-result message appears |
| Invalid animal ID | Error message and catalog link appear |
| Incomplete Match questionnaire | Missing questions are highlighted |
| No score reaches 70% | Low-match notice; results remain visible |
| Fafik in Match results | Uncertain compatibility is displayed |
| Adoption opened from Match | Shared answers are prefilled and editable |
| Adoption form submitted | Review screen, correction option and confirmation |
| Consultation description under 50 characters | Validation prevents submission |
| Consultation marked urgent | Warning and disabled submit button |
| Health symptoms selected | Veterinary consultation recommendation |
| Problem type Nie wiem or Inne | Manual assessment outcome |
| Sunday or 12:00 selected with a date | Unavailable appointment and alternative/waiting-list options |
| Standard consultation request | Summary with edit and cancellation options |
| Donation options changed | Summary, transfer title and ZBP QR code update live |
| Monthly donation selected | Standing-order notice appears on transfer and QR tabs |
| Contact form submitted | Confirmation screen appears with option to send another message |
| Narrow viewport | Responsive layout and wrapped/scrollable navigation |

---

## Current Scope & Limitations

- Animal data, health tags, characteristic meters and Match scores are fictional and intended for interface testing.
- Appointment availability rules (Sunday and 12:00) and the 70% Match threshold are illustrative. No actual availability or medical assessment is performed.
- Forms (adoption, behavioral consultation, contact) are client-side only: no submissions, bookings, emails or SMS are sent. Only Match answers (`sessionStorage`) and language preference (`localStorage`) are persisted in the browser.
- The donation QR code follows the Polish ZBP transfer standard using a test IBAN so banking apps can preview the transfer summary without allowing actual funds to be sent. Static QR codes do not support automatic recurring transfers.
- Pet care / hotel subpage, volunteering and found animal reporting modules are outside the currently implemented scope. Separate appointment scheduling, calendar export and veterinary referral downloads are not implemented.
