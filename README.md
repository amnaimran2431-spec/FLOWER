# THE FLOWERS TOWN

An editorial luxury floral storefront and atelier experience built for **THE FLOWERS TOWN** in Lahore, Pakistan.

## Brand Details

- **Brand**: THE FLOWERS TOWN
- **Phone / WhatsApp**: `0347 3091455` (`+92 347 3091455`)
- **Atelier Address**: Sagianwala Bypass, 1, Shahdara Town, Lahore, 54000, Pakistan

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion**: `motion/react`
- **Icons**: `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates the production bundle inside `dist/`.

## Netlify Deployment

The repository includes a pre-configured `netlify.toml` in the project root with SPA routing (`/* -> /index.html`), Node 20 build environment, and security headers.

1. Push this repository to GitHub.
2. Connect the repository in Netlify (`Add new site` -> `Import an existing project`).
3. Netlify will automatically read `netlify.toml`, run `npm run build`, and publish `dist`.
