# Anuj Sharma — Portfolio

Personal engineering portfolio built with Astro, React, and Tailwind CSS.

## Configuration

- `SITE_URL` in [`src/site.config.mjs`](src/site.config.mjs) sets the deployed site URL.
- `RESUME_URL` in [`src/site.config.mjs`](src/site.config.mjs) controls the **Download resume** button:
  - **Option 1 (this repository):** Upload or replace `public/resume.pdf` on GitHub (`Anuj-Sharma01/my_portfolio`), and Vercel will automatically redeploy with the updated `/resume.pdf`.
  - **Option 2 (external public GitHub file):** Set `RESUME_URL` to a public GitHub raw PDF URL (e.g., `https://raw.githubusercontent.com/Anuj-Sharma01/<repo>/main/resume.pdf`) to update the PDF directly in that repo without redeploying.

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Run the development server:

```bash
pnpm dev
```

3. Build for production:

```bash
pnpm build
```

## Attribution & License

- Based on DarkMinimal, designed and coded by [Andres Hernandez](https://github.com/Gothsec), distributed by [ThemeWagon](https://themewagon.com)
- Licensed under [MIT](LICENSE)
