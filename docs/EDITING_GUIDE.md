# Edit Your Ved Automobiles React Website

## Change content (no layout code needed)

Open **`src/business.json`**. All editable website text and business details are here:

| Want to change | Look for |
|---|---|
| Phone / Call Now | `phone` |
| WhatsApp button | `whatsapp` |
| Published website address | `websiteUrl` |
| Customer review link | `googleReviewUrl` |
| Repair categories | `services` |
| Brand names | `brands` |
| Spare-parts categories | `parts` |
| Gallery photos | `gallery` |
| Search result title | `seo.title` |
| Search result description | `seo.description` |
| Structured business address for search engines | `structuredData.address` |
| Logo text | `branding` |
| Menu labels and order | `content.navigation` |
| Main headline, introduction and buttons | `content.hero` |
| Section headings and descriptions | `content.services`, `content.brands`, `content.parts`, etc. |
| Why-visit reasons / visitor steps | `content.why.items` / `content.steps.items` |
| Questions and answers | `content.faq.items` |
| Contact FAQ for each phone/WhatsApp combination | `content.faq.contact` |
| Shared button labels | `content.common` |
| Color picker label | `content.common.themePicker` |
| Theme presets and their names | `themePresets` |
| Footer text | `content.footer` |

Leave phone or WhatsApp blank (`""`) to hide the corresponding buttons. Set any service/part's `show` to `false` to hide that card.

## Change a headline or paragraph

Inside `content`, find the matching section. For example, `content.services` contains:

```json
"title": ["Our services", "& spare parts"],
"lead": "Motorcycle and scooter servicing, repairs and spare parts at our workshop near Etah Chungi, Aligarh. Bring your bike and tell us what you need."
```

Each `title` entry starts a new line. The hero uses four `heading` entries, with its highlighted joiner in `headingJoiner`. Keep those four entries to retain the original hero layout.

Keep existing placeholders such as `{name}`, `{address}`, and `{year}`: the page fills them from the business details or current year. In the directions FAQ, `{directions}` becomes a clickable Maps link; keep its `type` as `directions`. The contact FAQ uses `type: "contact"` to select the appropriate answer automatically. Other FAQs only need `question` and `answer`, so you can add or remove them in the same list.

Menu labels can change freely. Keep the existing `href` values (such as `#services`) so links continue to reach the correct sections. `header: false` makes a link appear only in the footer. Gallery links hide automatically when no usable photos remain.

JSON uses double quotes and does not allow comments or a comma after the last item. Write a quote inside a string as `\"`. Text is rendered safely as text; do not paste HTML tags into these fields. SEO and structured-data changes appear in the production output after `npm run build`.

## Add a workshop photo

1. Copy your real photo into **`public/images/`**. Use a short name such as `shop-front.webp`.
2. In `src/business.json`, locate `gallery`.
3. Set its `src` to just **`shop-front.webp`**.
4. Edit `alt` and `caption` to describe the real photo.
5. Save, preview with `npm run dev`, then commit and push to GitHub.

If every gallery `src` is empty, the Gallery section and its header, mobile menu and footer links are hidden. Broken images remove themselves; if all photos fail, the gallery and its links hide too.

## Add a motorcycle brand image (optional)

The current brand cards are text-only; they do **not** pretend to show official logos.
To add a verified/approved image later, put it into `public/images/` and change a brand value from a string to an object, for example:

```json
{ "name": "Bajaj", "image": "approved-bajaj-image.webp" }
```

Use only image assets you have permission to publish. Brand names do not imply official dealership affiliation.

## Change theme colors

The floating palette at the bottom-left offers four presets. Visitors can change colors without reloading; their choice is remembered in that browser for this website. Orange is the first-visit default and the fallback for an unknown saved choice. Selection still works when browser storage is blocked.

Edit `themePresets` in `src/business.json`. Each entry contains a stable `id`, a displayed `name`, a main `color` and a darker `darkColor`. Use six-digit hexadecimal values, for example:

```json
{ "id": "orange", "name": "Orange", "color": "#F97316", "darkColor": "#C2560C" }
```

Keep the `orange` entry as the default. Keep existing IDs when renaming a color so saved preferences continue to work. The code derives RGB shadow/glow colors automatically. Main color backgrounds use dark text; the picker and back-to-top darker hover backgrounds use white icons.

The controls live in the `THEME COLOR PICKER` section of `src/UI.jsx`. Styling lives in `src/site.css`, using `--accent`, `--accent-dark` and `--accent-rgb`; existing `--orange` variables are aliases. Inline SVG artwork also uses `--accent`. The original neutral backgrounds and third-party brand/map colors are preserved.

## Change layout/design

- `src/site.css`: colours, spacing, sizes and responsive rules.
- `src/Page.jsx`: all named page sections in page order, including the contact section and FAQs. Use **Ctrl+F** for `HERO`, `SERVICES`, `LOCATION`, or another section marker. Address-copy feedback lives in `Location` here.
- `src/UI.jsx`: header, mobile menu, footer, mobile action bar, shared controls, text/link helpers and SVG artwork. Menu state lives in `Header` here.
- `src/App.jsx`: page composition and gallery failure state. Its `PAGE EFFECTS` block controls scroll reveals, active navigation, the progress bar, the mobile action bar and hero motion.
- `src/main.jsx`: React startup and hydration. Routine edits do not need changes here.

The six source files stay directly inside `src/`. `App` imports `Page` and `UI`; `Page` imports `UI`. Content and business details remain in `business.json`.

The original single-file reference remains unchanged in `backup/original-index.html`.

## Keep code formatting consistent

Use **actual tab characters** for indentation, displayed with **Tab Size 4**. After changing code, run:

```bash
npm run format
```

To check formatting without rewriting files, run:

```bash
npm run format:check
```

The commands format/check JSX, JavaScript, JSON and CSS files under `src/`, the build scripts under `scripts/`, and the root `vite.config.js`, `index.html` and `package.json`. The configuration uses `useTabs: true` and `tabWidth: 4` in the `prettier` section of `package.json`; `.editorconfig` specifies matching tab indentation and tab width. Prettier is a development tool and is not shipped as part of the website.

The commands exclude `node_modules/`, `dist/`, `package-lock.json`, documentation and the original HTML backup. The generated lockfile keeps npm's formatting. Spaces may still appear inside text, comments or alignment; code indentation uses tabs.

## Before publishing

1. Preview locally with `npm run dev`.
2. Check desktop and mobile.
3. Run `npm run format:check`, then `npm run build` to generate and validate `dist/`.
4. Commit + Push in GitHub Desktop.

**Important:** The shop serves conventional motorcycle/scooter repair enquiries and spare parts. Do not broaden services to unsupported vehicles or add unsupported credentials, inventory claims, warranties, prices, or reviews.
