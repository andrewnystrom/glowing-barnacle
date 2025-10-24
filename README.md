## Getting Started

First, run the following command to install the dependencies:
```bash
npm install
```

Next, you can start up the development server with the following commands:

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

## Testing

You can run unit test with the following command:
```bash
npm run test
# or
npm run test: ui
# or
npm run test:coverage
```

## Linting

You can run the linter with the following command:
```bash
npm run lint
```

## Technology Stack
1. NextJS - Version 16
2. React - Version 19
3. ESLint + Stylistic (with custom rules)
4. Vitest
5. Prime React (V11)
6. Tailwind CSS (V4)
7. React Testing Library (RTL)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Other Notes
Make sure you have the following in your VS Code Settings JSON:
```json
{
  "files.associations": {
    "*.css": "tailwindcss",
    "*.scss": "tailwindcss"
  }
}
```