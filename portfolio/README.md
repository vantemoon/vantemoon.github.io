# Sylvia Sun Portfolio

This is a statically exported Next.js portfolio deployed through GitHub Pages.

## Adding a project

Project content lives in `app/data/projects.ts`.

1. Add a project object to the `projects` array.
2. Give it a stable `slug`, chronological `yearGroup`, and one or more approved categories.
3. Set `fabric` to the name of an image in `public/fabric` (with a square copy in `public/fabric/thumb`).
4. Add project media under `public` or use a placeholder until media is ready.
5. Set `featured: true` only when the project should appear on the homepage.
6. Add a `caseStudy` object only when a dedicated route is needed.

Case-study links remain hidden while their status is `draft`. Change the status
to `published` when the page content is ready.

## Development

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Validation

```bash
npm run lint
npm run build
```

The build creates a static export in `out`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
