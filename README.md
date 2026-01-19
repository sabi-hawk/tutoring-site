# Tutoring Site

Frontend-only Next.js application that displays content managed by the admin-control panel.

## Overview

This is a frontend application that consumes the API from `admin-control` to display pages, items, categories, and sections. All content is managed through the admin panel, and this site displays it to end users.

## Features

- 🎨 Dynamic page rendering based on admin-managed content
- 📱 Responsive design with Tailwind CSS
- 🚀 Server-side rendering with Next.js
- 🔄 Real-time content updates (when admin publishes changes)
- 📄 SEO-friendly pages with dynamic metadata

## Getting Started

### Prerequisites

- Node.js 18+ installed
- `admin-control` server running and accessible

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Edit `.env` and set your admin-control API URL:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) (or the port shown) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
tutoring-site/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── items/        # Item detail pages
│   │   ├── categories/   # Category detail pages
│   │   └── [...slug]/    # Dynamic pages
│   ├── components/       # React components
│   │   └── sections/     # Section components
│   └── lib/              # Utilities
│       └── api.ts        # API client
├── public/               # Static assets
└── package.json
```

## API Integration

This application consumes the following API endpoints from `admin-control`:

- `GET /api/pages/[slug]` - Get page by slug
- `GET /api/pages/by-slug/[...slug]` - Get page by slug array
- `GET /api/items` - Get all published items
- `GET /api/items/id/[id]` - Get item by ID
- `GET /api/categories` - Get all published categories
- `GET /api/categories/id/[id]` - Get category by ID
- `GET /api/sections?pageId=...` - Get sections for a page/item/category

See `admin-control/API_DOCUMENTATION.md` for detailed API documentation.

## Environment Variables

- `NEXT_PUBLIC_API_URL` - URL of the admin-control API server (required)

## Next Steps

1. **Copy Section Components**: Copy section components from `admin-control/src/components/sections/` to this project
2. **Copy Navbar/Footer**: Copy navigation and footer components
3. **Copy Template Components**: Copy item and category template components
4. **Implement Dynamic Routes**: Set up `[...slug]`, `items/[slug]`, and `categories/[slug]` pages
5. **Add Error Handling**: Implement proper error boundaries and 404 pages
6. **Add Loading States**: Enhance loading states for better UX

## Development Notes

- This is a frontend-only application - no database or server-side logic
- All content is fetched from the admin-control API
- The API automatically filters to only return published content
- CORS is configured on the admin-control server to allow requests from this frontend

## License

Private project

