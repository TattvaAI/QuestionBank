# Campus Vault 🎓

A modern, crowdsourced platform for students to share and access previous year question papers (PYQs), notes, and study materials.

## Features

- 📚 Browse thousands of question papers and study materials
- 🔍 Advanced search and filtering (University, Branch, Semester, Subject)
- 📊 Contributor leaderboard
- 🛠️ Student tools (Photo Resizer, CGPA Calculator)
- 🌙 Dark mode support
- 📱 Fully responsive design

## Tech Stack

- **Framework:** Next.js 16 (App Router) with Turbopack
- **Styling:** Tailwind CSS 4
- **Backend:** Google Sheets (as database)
- **Storage:** Google Drive
- **Deployment:** Vercel
- **Language:** TypeScript

## Getting Started

### Installation

1. Clone and install:
\`\`\`bash
npm install
\`\`\`

2. Create \`.env.local\`:
\`\`\`env
NEXT_PUBLIC_SHEET_CSV_URL=your_google_sheet_csv_url
NEXT_PUBLIC_GOOGLE_FORM_URL=your_google_form_url
\`\`\`

3. Run development server:
\`\`\`bash
npm run dev
\`\`\`

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy!

---

Made with ❤️ by Students, for Students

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

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
