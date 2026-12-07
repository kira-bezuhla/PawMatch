# PawMatch — Interactive Web Prototype

Interactive front-end prototype for **PawMatch**, an animal shelter and pet adoption platform. Built with vanilla HTML, CSS, and JavaScript based on Miro wireframes to validate user flows, layout structure, and basic interactivity without a backend.

---

## Project Structure

```text
PawMatch/
├── index.html          # Home page (emergency bar, hero banner, featured pets, quick actions)
├── adopt.html          # Pet adoption catalog page ("Zwierzaki do adopcji")
├── css/
│   ├── reset.css       # Browser default style reset
│   ├── variables.css   # Global design tokens (colors, typography, spacing, radii, shadows)
│   └── style.css       # Shared UI components and page-specific layouts
├── js/
│   ├── data.js         # Mock dataset (animals list) and route constants
│   └── main.js         # DOM rendering and prototype user flow handlers
└── assets/
    ├── icons/          # SVG icons and UI graphics
    └── images/         # Pet photos and static placeholders
```

---

## Styling & Architecture Conventions

### 1. CSS Load Order
Every HTML page must load stylesheets in the following strict order inside `<head>`:
1. `css/reset.css` — normalizes browser defaults.
2. `css/variables.css` — defines `:root` custom properties.
3. `css/style.css` — consumes those variables to style components and layouts.

### 2. Design Tokens (`css/variables.css`)
Avoid hardcoding hex colors, font sizes, or border radii directly in `style.css`. Always use tokens from `variables.css`:
- **Brand & Actions:** `--color-primary`, `--color-primary-hover`, `--color-primary-soft`
- **Emergency / Alerts:** `--color-danger`, `--color-danger-dark`
- **Surfaces & Text:** `--color-bg-page`, `--color-bg-surface`, `--color-border`, `--color-text-main`, `--color-text-muted`
- **Card Placeholder Themes:** `--card-yellow-*`, `--card-peach-*`, `--card-mint-*`
- **Layout & Shape:** `--container-max`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`

### 3. Naming Convention
Classes follow a simplified **BEM-like** convention (`block__element--modifier`):
- **Block:** `.animal-card`
- **Element:** `.animal-card__banner`, `.animal-card__body`
- **Modifier:** `.animal-card__banner--yellow`, `.btn--primary`, `.main-nav__link--active`

---

## JavaScript & Mock Data

### `js/data.js`
Acts as a lightweight local database:
- `ANIMALS_DATA`: Array of animal objects (`id`, `name`, `species`, `ageGroup`, `gender`, `size`, `activity`, `theme`, `featured`, etc.).
- `ROUTES`: Centralized map of HTML page paths (`home`, `adopt`) used for navigation links.

### `js/main.js`
- Dynamically renders `featured: true` animals onto the home page (`#featured-animals-grid`).
- Binds prototype event listeners (`alert` placeholders or navigation triggers) for unimplemented screens (e.g., Match Quiz, Found Animal Report).
- Scripts are loaded at the bottom of `<body>` in order: `data.js` first, then `main.js`.


