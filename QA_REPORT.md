# Build & QA notes

Verified on 12 December 2026 with Node.js 22.20.0 and headless Chrome 158.0.8127.108.

## Source simplification

- The website now uses **six source files**: `App.jsx`, `Page.jsx`, `UI.jsx`, `business.json`, `site.css`, and `main.jsx`.
- `App.jsx` is now **116 lines**, handling composition, gallery failure state and scroll effects. Sections remain named and grouped in page order in `Page.jsx`; header/footer controls, the theme picker, shared helpers and artwork are grouped in `UI.jsx`. There is no separate hook file or file for each section.
- Imports run one-way from `App` to `Page`/`UI` and from `Page` to `UI`. The default `App` export and pre-render entry point remain unchanged.
- Business details, page copy, navigation, FAQs, SEO and structured business information are editable in `business.json`.
- Preserved all existing business values and recent changes, including the back-to-top control and full-color map. Added theme preset settings and shared accent styles. The favicon and HTML backup are unchanged; the backup SHA-256 remains `BBA213EDB6DC331889E6BADFA431CB9135737F60F3EDBF37E530499009A90FAA`.

## Code formatting

- Prettier **3.10.2** is pinned as a development dependency and recorded in the lockfile. Configuration is stored in `package.json`, with no additional formatter configuration file.
- All editable code uses actual tab characters with tab width 4 and LF endings. JavaScript uses single quotes, JSX attributes use double quotes, and semicolons are preserved. Prettier and `.editorconfig` have matching tab settings.
- Formatting covers all six source files, both build scripts, `vite.config.js`, `index.html` and `package.json`. The generated npm lockfile, build artifacts, dependencies, Markdown documents and original HTML backup are excluded.
- Prettier's `--debug-check` passed on all 11 code/config files before conversion. `npm run format:check` passed after conversion, and resolved formatter options confirm `useTabs: true` and `tabWidth: 4` for every target. Comment padding and text spacing remain where needed.
- The tab conversion produced byte-for-byte identical production JavaScript and CSS. Rendered React page markup, structured data and parsed business data match the previous build; the lockfile and original HTML backup are unchanged. This formatting-only change did not require repeating the 62 browser behavior checks from the theme feature.

## Production build

- `npm run build` passed with real pre-rendered React HTML and **20 build checks**, including the theme picker and orange default selection. The default page retains 7 service cards, 4 brand cards and 6 spare-parts cards.
- Existing page content is preserved, with themed SVG attributes and the new picker added to the rendered markup. The initial server/browser render remains orange, followed by restoration of any valid saved preference after hydration.
- A separate temporary production build passed with populated phone, WhatsApp, website and review URLs, a gallery entry, hidden cards and edited SEO. Checked canonical/social URLs, structured data, normalized phone numbers, escaped metadata and safe rendering of text containing markup characters.

## Browser verification

**62 browser checks passed**, without runtime or hydration errors. These include the existing 41 regression checks and 21 theme/control checks:

- Compared the latest working build with the themed build at **1440 × 1000** and **390 × 844**. Existing section geometry is preserved and neither viewport has horizontal overflow. Also verified that section order matches the original HTML. Screenshots now include the new floating palette control.
- Mobile menu opening, Escape closing, scroll locking/restoration and navigation; native FAQ opening and closing.
- Scroll reveals, active navigation, header state, progress bar, mobile dock, hero parallax and pointer tilt/reset.
- Reduced-motion behavior, reveal fallback without IntersectionObserver, and visible production content with JavaScript disabled.
- Native clipboard copy and the 2.2-second feedback reset; fallback when the API is unavailable or permission is denied; accurate feedback when both copy methods fail.
- Empty, phone-only, WhatsApp-only and combined contact settings, including FAQs and spare-parts enquiry links.
- Review links, plural review counts, disabled/empty ratings, hidden service/part cards, consecutive card numbering and optional brand images.
- Empty, valid, partially broken and fully broken galleries, including all three gallery navigation links.
- Edited copy, escaped text, added FAQs, renamed gallery labels, updated Maps URLs and valid internal link targets.
- Orange on first visit, all four presets, exactly one selected/checkmarked color, consistent accent updates across heading text, header/footer logos, hero and brand wheels, progress bar and glow. Switching colors preserves scroll position, native FAQ state and the existing page DOM.
- Remembered purple selection after production hydration; safe orange fallback for unknown saved IDs or blocked storage; working color selection when storage reads/writes throw.
- Actual mouse clicks and keyboard Enter/Space selection, Escape dismissal with focus restoration, outside-click dismissal and automatic hiding/closing when opening the mobile menu.
- Palette/panel fit at **1440**, **390** and **320** pixels without overlapping the back-to-top button or mobile action bar. Blue theme screenshots were visually reviewed on desktop/mobile.
- Back-to-top functionality with a selected theme, reduced-motion handling, and hiding the inactive picker when JavaScript is disabled.

Google Fonts and Google Maps network requests were blocked during browser checks. Verified fallback-font layouts and generated Maps links/embed URLs; live third-party service responses were not tested. Test fixtures and browser artifacts were kept in the system temporary directory, outside the project's source files.
