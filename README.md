<!-- This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. -->

# MetaForge AI

Metadata-driven application generator built using Next.js, TypeScript, PostgreSQL, and Prisma ORM.

---

## Features

- Dynamic form generation using JSON schemas
- Metadata-driven rendering architecture
- Dashboard for saved applications
- API routes using Next.js
- PostgreSQL database integration
- Prisma ORM
- Error handling for unsupported field types
- Deployment on Vercel

---

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Vercel

---

## Project Structure

```bash
app/
 ├── api/
 ├── create-app/
 ├── dashboard/
 ├── preview/

lib/
prisma/
```

---

## Installation

```bash
npm install
npm run dev
```

---

## Environment Variables

Create `.env` file:

```env
DATABASE_URL=your_database_url
```

---

## Deployment

Deployed using Vercel.

---

## Architecture

The application follows a metadata-driven architecture where forms are dynamically generated from JSON schemas instead of hardcoded UI components.

---

## Edge Cases Handled

- Unsupported field types
- Invalid JSON schema
- Empty schema validation
- Database connection handling

---

## Future Improvements

- Authentication
- AI schema generation
- Drag-and-drop builder
- Live collaborative editing

---

## Author

Built by Nagasrija