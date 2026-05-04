# Virtual Office Bangalore — Next.js Website

A 4-page SEO-optimized Next.js website for a virtual office business in Bangalore.

## Pages

- `/` — Homepage (Hero + Locations + Why Us + FAQ + Testimonials + CTA)
- `/pricing` — Plans & Pricing (Office cards + Services + Pricing table)
- `/reviews` — Client Reviews
- `/contact` — Contact & Enquiry Form

## Tech Stack

- **Next.js 14** (App Router) — SSR + static generation for SEO
- **Tailwind CSS** — utility-first styling
- **React** — client components for interactivity

## SEO Features

- ✅ Unique `<title>` and `<meta description>` per page
- ✅ Open Graph & Twitter card tags
- ✅ Canonical URLs
- ✅ JSON-LD structured data (LocalBusiness schema)
- ✅ `sitemap.xml` auto-generated
- ✅ `robots.txt` auto-generated
- ✅ Semantic HTML (h1/h2/h3 hierarchy)
- ✅ Mobile responsive

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Connect Lead Form

In `components/LeadForm.js`, update `handleSubmit` to POST to your API/CRM:

```js
const handleSubmit = async (e) => {
  e.preventDefault()
  await fetch('/api/leads', {
    method: 'POST',
    body: JSON.stringify(form),
  })
  setSubmitted(true)
}
```
