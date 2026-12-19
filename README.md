# Sami Khan's portfolio

The React and Vite site runs from [Protfolio/frontend](Protfolio/frontend). It uses static hosting and needs no backend.

## Local development

Use Node 22.12+ or 24. From the repository root run the following commands.

```sh
cd Protfolio/frontend
npm ci
npm run dev
```

## Where to edit

| Path inside the frontend | Contents |
| --- | --- |
| `src/App.jsx` | Page order and the project dialog |
| `src/sections/` | Home and About portraits, projects, skills and education, services and contact |
| `src/components/` | Navigation, WhatsApp and GitHub activity |
| `src/data/` | Contact details, project catalog and featured order |
| `src/hooks/` | Loading content near the viewport |
| `src/game/` | Cursor Snake logic, artwork and styling |
| `src/styles/` | Site and section styles |
| `public/` | Files shipped with the site, including the CV |
| `images/` | Private local photos and scans excluded from Git and the production build |

For a project with `cover: 'example'`, add `example.webp` and `example-thumb.webp` to `public/projects/`. For `preview: 'example'`, add `example.webp` and `example-mobile.webp` to `public/previews/`. The first entry in `highlights` opens by default.

The home and about images each use desktop and small WebP files under `public/portraits/`. The JPG in that folder is the social sharing image. Replace `public/Sami-Khan-CV.pdf` to update the CV. Keep personal photos and scans outside `public/`.

## Build and deploy

Run `npm run lint` and `npm run build` in the frontend directory. Use `npm run preview` for a local preview. The optional `npm test` checks the built site with Microsoft Edge. Set `BROWSER_CHANNEL=chrome` to use installed Chrome instead.

Upload the contents of `Protfolio/frontend/dist/` to the static host. Include `.htaccess` on Apache. When uploading in stages, replace `index.html` last.
