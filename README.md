# Grah Panchal · Portfolio

A React and Vite site with a canvas star field, an interactive cube, a rotating globe, optional ambient sound, and five small project demos. The artwork, fonts, logo and résumé are local files. No API keys, database or backend setup are required.

## Run locally

Extract the ZIP first. Open the folder containing `package.json` in VS Code and use its terminal. Node.js 22.12+ or 24 is recommended. The project also accepts Node 20.19.x and later 20.x releases.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with **Ctrl+C**. Opening `index.html` directly skips the JSX build and will not start the app.

To check the optimized version locally, run the following commands.

```sh
npm run build
npm run preview
```

## Update the existing Vercel site

The live portfolio uses the project name `grah-panchal`. The ZIP contains no account credentials or project binding. Run these commands in the extracted project folder.

```sh
npx vercel login
npx vercel link --project grah-panchal
npx vercel
```

Choose the account or team that owns **grah-panchal** and confirm the existing project. If prompted to create a project, stop and check the account and project name. Review the preview URL, including the résumé download, mobile menu and demos.

To publish to the linked project and update [grah-panchal.vercel.app](https://grah-panchal.vercel.app), run the production command only when you are ready.

```sh
npx vercel --prod
```

For future updates, edit the source, run the local build, check a preview with `npx vercel`, then deploy with `npx vercel --prod`. The original private portfolio is maintained separately.

### If you prefer GitHub

Push the extracted source files to a repository, keeping `package.json` at the repository root. In Vercel, connect that repository to your existing project to retain the same address. Import it as a new project only if you want a separate site. Check these settings if any previous overrides are present.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Folder containing `package.json` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None |

The included `vercel.json` sets the framework, install command, build command, output directory and résumé indexing header. A public site makes the PDF, phone number and email address accessible to visitors. The PDF’s `noindex` header asks search engines to skip it. Anyone with the link can still download the file.

## Where to edit

| Change | File |
| --- | --- |
| Role, availability, email, social profiles, employment, skills, About and education | `src/data/profile.js` |
| Project names, external links, descriptions, technology stacks and build notes | `src/data/projects.js` |
| Page sections and project selection | `src/components/` |
| Demo interactions and sample data | `src/demos/` |
| Canvas artwork and browser audio | `src/animation/` |
| Motion and audio preferences | `src/hooks/` |
| Layout, colors and responsive styles | `src/styles.css` |
| Page title, search description and link preview text | `index.html` |
| Images, logo, fonts and font licenses | `public/assets/` |
| Downloadable résumé | `public/Grah-Panchal-Resume.pdf` |

To update the PDF, replace it using the same name. Review the sample questions and page count in `src/demos/Documents.jsx` after any résumé change.

Each demo runs locally in the browser. Chat messages, board movements and saved jobs are temporary. Document search uses prepared résumé examples. The market chart uses synthetic data. The standalone apps linked by **Open app** are separate projects.

## Quick checks

- Click the cube, toggle sound, pause motion and check the narrow-screen menu.
- Send a message as Mira, switch to Dev and reset the chat.
- Choose a document question and expand its source. Move a Zira task by click, keyboard or drag.
- Save a sample job, open the shortlist and change the market report mode.
- Open build notes, check the RMC link, download the PDF and copy the email address.

[Link a Vercel project](https://vercel.com/docs/cli/link) · [Deployment commands](https://vercel.com/docs/cli/deploy)
