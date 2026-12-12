# Ved Automobiles — React Website

Free, static **React + Vite** website. No Eleventy, backend, database or paid API.

## Start in VS Code (Windows)

1. Install Node.js LTS: https://nodejs.org/en/download
2. Open this extracted folder using **VS Code → File → Open Folder**.
3. Open **Terminal → New Terminal**.
4. Run (one command at a time):

   ```bash
   node --version
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually **http://localhost:5173/**).

## Make a production website

```bash
npm run build
npm run preview
```

The `dist/` folder is the static website. `npm run build` also pre-renders HTML for search engines and checks the output.

## Where to edit

The website has **six source files**. `App.jsx` handles page composition, gallery state and scroll effects. Page sections are grouped in `Page.jsx`; shared controls and artwork are grouped in `UI.jsx`. There is no separate file for each section or hook.

| Change | File |
|---|---|
| Phone, WhatsApp, address, services, brands, gallery | `src/business.json` |
| All page text, headings, menu labels, buttons, FAQs | `src/business.json` → `content` |
| Theme color choices and their names | `src/business.json` → `themePresets` |
| SEO title, description and structured business address | `src/business.json` → `seo` / `structuredData` |
| Colours, fonts, spacing and mobile layout | `src/site.css` |
| Page section layouts, contact section and FAQs | `src/Page.jsx` — search for the section name |
| Header, mobile menu, footer, shared controls and artwork | `src/UI.jsx` |
| Page composition, gallery visibility and scroll effects | `src/App.jsx` |
| React startup (rarely needs editing) | `src/main.jsx` |
| Workshop photos | `public/images/` |

Empty phone, WhatsApp and gallery entries remain hidden. Check any service descriptions with the business owner before publishing.

Build scripts and configuration stay outside `src/`; everyday content and design edits only need the files listed above. Keep `node_modules/` for installed dependencies and upload the generated `dist/` directory when using static hosting.

## Change the theme color

Use the floating palette button at the bottom-left of the website to choose Orange, Blue, Green or Purple. Orange is selected for first-time visitors. Your choice is saved in this browser for this website and restored after reloading. Choose Orange to return to the default.

The picker sits above the mobile action bar and hides while the mobile menu is open. If browser storage is unavailable, color switching still works for the current visit. Buttons, inline artwork, progress indicators, shadows and gradients follow the selected accent; neutral backgrounds, Google Maps, WhatsApp branding and the favicon retain their existing colors.

## Format code

Editable code uses **actual tab characters with Tab Size 4** and LF line endings. JavaScript uses single quotes, and JSX attributes use double quotes. Run:

```bash
npm run format
npm run format:check
```

The first command formats the code; the second checks it without changing files. Prettier is pinned as a development dependency, with `useTabs: true` and `tabWidth: 4` in `package.json`, plus matching settings in `.editorconfig`.

The commands cover JSX, JavaScript, JSON and CSS under `src/`, the build scripts, `vite.config.js`, `index.html` and `package.json`. Dependencies, generated build files, the npm lockfile, documentation and the original HTML backup are excluded.

## Complete beginner guides

- **`docs/SETUP_VSCODE.md`** — install software, preview, fix simple errors.
- **`docs/GITHUB_CLOUDFLARE.md`** — publish the repository to GitHub and host it for free.
- **`docs/EDITING_GUIDE.md`** — edit business details and photos safely.

## Go live

In Cloudflare Pages, connect your GitHub repository and use:

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

Cloudflare creates a free `*.pages.dev` link. After it is live, add that exact URL to `src/business.json` as `websiteUrl`, rebuild and push the change.

## Notes

- Original working HTML is saved at `backup/original-index.html`.
- The React source is **not** a page you can run by double-clicking `index.html`; use `npm run dev`.
- Vite is the development/build tool. React is the website UI; the published `dist/` site needs no Node.js server.
- Brand names are informational and do not imply official dealerships.
