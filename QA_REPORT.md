# Build & QA notes

Verified on 9 December 2026 with Node.js 22.20.0 and headless Chrome 158.0.8127.108.

## Source simplification

- The website now uses **six source files**: `App.jsx`, `Page.jsx`, `UI.jsx`, `business.json`, `site.css`, and `main.jsx`.
- `App.jsx` is now **110 lines**, handling composition, gallery failure state and scroll effects. Sections remain named and grouped in page order in `Page.jsx`; header/footer controls, shared helpers and artwork are grouped in `UI.jsx`. There is no separate hook file or file for each section.
- Imports run one-way from `App` to `Page`/`UI` and from `Page` to `UI`. The default `App` export and pre-render entry point remain unchanged.
- Business details, page copy, navigation, FAQs, SEO and structured business information are editable in `business.json`.
- Preserved `business.json` and the current `site.css` byte for byte, including edits made after the earlier consolidation. The HTML backup is unchanged; its SHA-256 remains `BBA213EDB6DC331889E6BADFA431CB9135737F60F3EDBF37E530499009A90FAA`.

## JSX formatting

- Prettier **3.10.2** is pinned as a development dependency and recorded in the lockfile. Configuration is stored in `package.json`, with no additional formatter configuration file.
- All four JSX files use four spaces per indentation level, LF endings, single JavaScript quotes, double JSX quotes and semicolons. `.editorconfig` has matching JSX-specific indentation settings.
- `npm run format:check` and `prettier --debug-check "src/*.jsx"` both passed. No literal tabs or CRLF endings remain in JSX. The formatter commands target JSX only.

## Production build

- `npm run build` passed with real pre-rendered React HTML and **18 build checks**. The default page retains 7 service cards, 4 brand cards and 6 spare-parts cards.
- Rendered content matches the latest working version after normalizing formatting and React text separators.
- A separate temporary production build passed with populated phone, WhatsApp, website and review URLs, a gallery entry, hidden cards and edited SEO. Checked canonical/social URLs, structured data, normalized phone numbers, escaped metadata and safe rendering of text containing markup characters.

## Browser verification

**41 browser checks passed**, without runtime or hydration errors:

- Compared the latest working build with the split/formatted build at **1440 × 1000** and **390 × 844**. Section geometry and viewport screenshots match exactly at both sizes, and neither viewport has horizontal overflow. Also verified that section order matches the original HTML.
- Mobile menu opening, Escape closing, scroll locking/restoration and navigation; native FAQ opening and closing.
- Scroll reveals, active navigation, header state, progress bar, mobile dock, hero parallax and pointer tilt/reset.
- Reduced-motion behavior, reveal fallback without IntersectionObserver, and visible production content with JavaScript disabled.
- Native clipboard copy and the 2.2-second feedback reset; fallback when the API is unavailable or permission is denied; accurate feedback when both copy methods fail.
- Empty, phone-only, WhatsApp-only and combined contact settings, including FAQs and spare-parts enquiry links.
- Review links, plural review counts, disabled/empty ratings, hidden service/part cards, consecutive card numbering and optional brand images.
- Empty, valid, partially broken and fully broken galleries, including all three gallery navigation links.
- Edited copy, escaped text, added FAQs, renamed gallery labels, updated Maps URLs and valid internal link targets.

Google Fonts and Google Maps network requests were blocked during browser checks. Verified fallback-font layouts and generated Maps links/embed URLs; live third-party service responses were not tested. Test fixtures and browser artifacts were kept in the system temporary directory, outside the project's source files.
