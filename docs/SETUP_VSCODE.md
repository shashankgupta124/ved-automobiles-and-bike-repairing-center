# Setup React Website in VS Code — Windows

Follow these steps once when setting up a new computer.

## Step 1 — Install Node.js

1. Open https://nodejs.org/en/download
2. Download and install **Node.js LTS** for Windows (version 22.12+ or newer).
3. Restart VS Code if it was already open.

## Step 2 — Open the website project

1. Download `ved-bike-repair-react.zip` and **Extract All**.
2. Open **VS Code → File → Open Folder**.
3. Select the extracted **`ved-bike-repair-react`** folder (the one containing `package.json`).
4. Click **Terminal → New Terminal**.

## Step 3 — Install project dependencies

Run each command in the terminal:

```bash
node --version
npm --version
npm install
```

You do **not** need `npm init -y`, `npm create vite` or an Eleventy install. The complete React project is already created.

## Step 4 — View the website on your PC

```bash
npm run dev
```

Open the URL shown in the terminal, usually **http://localhost:5173/**.

- Edit a `.jsx`, `.json` or `.css` file.
- Press **Ctrl+S** to save.
- The browser updates automatically.
- Press **Ctrl+C** in the terminal to stop the server.

## Step 5 — Build the live website

```bash
npm run build
npm run preview
```

`dist/` contains the production HTML, CSS and JavaScript. The build automatically checks for broken/missing page sections.

## Step 6 — Publish for free

Follow **`docs/GITHUB_CLOUDFLARE.md`**.

## Step 7 — Edit business information later

Open **`src/business.json`** and update:

- `phone`: digits including country code; example `919876543210`.
- `whatsapp`: digits including country code.
- `services` / `parts`: change `title`, `text`, or `show`.
- `brands`: edit the brand names.
- `gallery`: add actual photo filenames after putting files in `public/images/`.
- `websiteUrl`: your real published `https://...pages.dev/` URL.
- `content`: section headings, paragraphs, buttons, navigation labels and FAQs.

Keep empty values (`""`) for details you don't want displayed.

## Quick fixes

| Problem | Do this |
|---|---|
| `node` or `npm` not recognised | Install Node.js LTS, then reopen VS Code. |
| PowerShell says `npm.ps1 cannot be loaded` | In VS Code Terminal, choose **Command Prompt**, then run `npm install`. |
| `Cannot find module` | Run `npm install` inside the folder containing `package.json`. |
| Port 5173 in use | Open the different local URL printed in the terminal. |
| Blank page | Look in VS Code terminal and Chrome Developer Tools Console for an error. |
| Picture missing | Check its filename and `public/images/` location. |

**Cost:** VS Code, Node.js, React, Vite, GitHub and Cloudflare Pages all have free options. Hosting remains free within the provider's Free-plan limits.

**GitHub tip:** After your first `npm install`, GitHub Desktop should include `package-lock.json` in your commit. This helps Cloudflare install the same dependency versions.
