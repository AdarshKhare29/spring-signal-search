# Spring Signal Search

A polished React product search experience built for the Searchspring front-end assessment.

The app uses Searchspring's Search API to display live product results, pagination, pricing, MSRP comparison, and lightweight cart-style interactions.

## Features

- Search products by keyword
- Submit search by pressing Enter or clicking the search button
- Live Searchspring API integration
- Product cards with image, name, price, and MSRP strike-through
- Top and bottom pagination
- Disabled previous/next states when appropriate
- Cart toggle interaction for each product
- Brand click resets the app to the homepage
- Responsive layout for desktop, tablet, and mobile
- Local static homepage images served from `public/images`
- Environment-based API configuration

## Tech Stack

- React
- Vite
- CSS
- lucide-react
- Searchspring Search API

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_SEARCHSPRING_SITE_ID=scmq7n
VITE_SEARCHSPRING_API_URL=https://api.searchspring.net/api/search/search.json
```

An `.env.example` file is included.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Deployment

Recommended deployment: Netlify.

Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

Add the environment variables from `.env` in the Netlify project settings before deploying.

## Notes

Product images come from the Searchspring API using `thumbnailImageUrl`.

Homepage and hero images are local assets in `public/images` so the UI does not depend on third-party image hotlinks.

Before submitting, update your LinkedIn profile URL in:

```text
src/data/profile.js
```
