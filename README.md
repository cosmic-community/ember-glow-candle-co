# 🕯️ Ember & Glow Candle Co.



A modern, beautifully designed candle store built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Browse hand-poured scented candles, quirky novelty products, and curated gift sets — all managed through your Cosmic CMS.

## Features

- 🕯️ **Full Product Catalog** with category filtering and search
- 📄 **Rich Product Detail Pages** with image galleries, scent profiles, and specifications
- ⭐ **Customer Reviews** with star ratings linked to products
- 🏷️ **Category Pages** — Scented Candles, Novelty Candles, Gift Sets
- 🔍 **Instant Search** across all products
- 📱 **Fully Responsive** design optimized for all devices
- 🎨 **Warm Candlelight Design** with amber tones and elegant typography
- ⚡ **Server Components** for fast initial page loads
- 🖼️ **Image Optimization** via imgix query parameters

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69a6179d59ab724979cf9814&clone_repository=69a61b6c59ab724979cf9819)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: A modern candle store with scented candles and novelty products."

### Code Generation Prompt

> "Build a Next.js website that uses my existing objects in this bucket"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router & Server Components
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with your candle store bucket

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ember-glow-candle-co

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Start development server
bun dev
```

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Products with Category Data

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Reviews for a Product

```typescript
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three content types from your Cosmic bucket:

| Content Type | Fields | Purpose |
|---|---|---|
| **Products** 🕯️ | description, price, featured_image, gallery, scent_profile, burn_time, weight, in_stock, category | Main product catalog |
| **Categories** 🏷️ | name, description, image | Product categorization |
| **Reviews** ⭐ | reviewer_name, rating, comment, product | Customer feedback |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables and deploy

<!-- README_END -->