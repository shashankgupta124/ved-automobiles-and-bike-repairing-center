# Publish React Website Free — GitHub + Cloudflare Pages

This guide uses buttons instead of Git terminal commands.

## A. Upload your code to GitHub

1. Create a free account at https://github.com
2. Download and install **GitHub Desktop**: https://desktop.github.com/
3. Log in to GitHub Desktop.
4. Choose **File → Add local repository** and select your extracted `ved-bike-repair-react` project folder.
5. If prompted that it is not yet a Git repository, choose **Create a repository here**.
6. Add an initial commit (use the message `Initial React website`).
7. Click **Publish repository**.
8. Give it a name such as `ved-bike-repair-react`; choose **Private** or **Public**.
9. Confirm by opening your repository on https://github.com

**Important:** Upload the project root containing `package.json`, `src/` and `public/`. Do not upload only `index.html`. The `.gitignore` file excludes `node_modules/` and `dist/` automatically.

## B. Host the website on Cloudflare Pages (₹0)

1. Create a free Cloudflare account: https://dash.cloudflare.com/sign-up
2. In the dashboard, open **Workers & Pages**.
3. Choose **Create application → Pages → Connect to Git** (button labels can vary slightly).
4. Connect your GitHub account and select `ved-bike-repair-react`.
5. Configure the project:

   | Setting | Value |
   |---|---|
   | Project name | `ved-bike-repair` (or available name) |
   | Production branch | `main` |
   | Framework preset | `React (Vite)` if offered |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | repository root (default) |

6. Click **Save and Deploy / Deploy site**.
7. Wait for Cloudflare to show a **Success** status.
8. Open your free public URL, such as `https://ved-bike-repair.pages.dev/` (subject to availability).

Cloudflare installs dependencies, builds React, and hosts the **static files**. No backend server is needed.

## C. Verify the public website

1. Open the public URL in a private/incognito browser window.
2. Test **Get Directions**, **Services**, **Spare Parts**, and the mobile menu.
3. Check the website on a phone.
4. Add the *exact* published URL to `src/business.json` as `websiteUrl`.
5. Commit and push that update. The next build adds the correct canonical/social URL.
6. If you manage the business listing, add the website URL to its Google Business Profile.

## D. Publish changes later (automatic)

1. Edit files in **VS Code** and save.
2. Run `npm run build` and verify the result locally.
3. Open **GitHub Desktop**.
4. Write a short summary, e.g. `Update spare parts section`.
5. Click **Commit to main**, then **Push origin**.
6. Cloudflare Pages deploys the new code automatically, keeping **the same public URL**.

## Cost and limitations

- GitHub's free accounts support repositories.
- Cloudflare Pages Free currently allows up to **500 builds/month**; other limits also apply.
- `*.pages.dev` is free; a separately purchased `.com` or `.in` domain is optional and not included.
- Avoid selecting paid upgrades, domains or extra paid services.

## If the build fails

- Check **Cloudflare Pages → Deployments → Build log**.
- Confirm the build command is `npm run build` and output is `dist`.
- Confirm Node.js is version **22.12 or newer**. The project includes `.nvmrc` with Node 22.
- Check the repository contains all files inside `src/`, `public/`, `package.json`, `vite.config.js`, and `scripts/`.

## Official help

- GitHub Desktop: https://docs.github.com/en/desktop
- Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Cloudflare Pages build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/

**Dependency tip:** Commit `package-lock.json` after running `npm install` on your computer. Do not commit `node_modules/` or `dist/`.
