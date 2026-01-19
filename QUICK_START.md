# Quick Start Guide - Tutoring Site

## Step 1: Create Environment File

Create a `.env` file in the `tutoring-site` root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Important:** Make sure the port matches your `admin-control` server port (default is 3000).

## Step 2: Start Admin Control Server

First, make sure the `admin-control` server is running:

```bash
cd admin-control
npm run dev
```

The admin-control server should be running on `http://localhost:3000`

## Step 3: Start Tutoring Site

In a new terminal, start the tutoring site:

```bash
cd tutoring-site
npm run dev
```

The tutoring site will run on `http://localhost:3001` (or the next available port).

## Step 4: Access the Sites

- **Admin Panel**: http://localhost:3000/admin
- **Tutoring Site (Frontend)**: http://localhost:3001

## What's Been Set Up

✅ All dynamic routes created:
- Home page (`/`)
- Items pages (`/items/[slug]`)
- Categories pages (`/categories/[slug]`)
- Dynamic pages (`/[...slug]`)
- 404 page

✅ API integration ready
✅ Components structure in place
✅ Loading states configured

## Next Steps

1. **Login to Admin Panel**: Go to http://localhost:3000/admin/login
2. **Create Content**: Add pages, items, and categories in the admin panel
3. **Publish Content**: Make sure to publish items so they appear on the frontend
4. **View Frontend**: Check http://localhost:3001 to see your content

## Troubleshooting

**Issue: Cannot connect to API**
- Make sure `admin-control` is running on port 3000
- Check that `.env` file has correct `NEXT_PUBLIC_API_URL`
- Verify CORS is enabled (should be automatic)

**Issue: No content showing**
- Make sure you have published pages/items/categories in admin panel
- Check browser console for errors
- Verify API is accessible: http://localhost:3000/api/items

**Issue: Port already in use**
- Change the port in `.env` or use `npm run dev -p 3002` for tutoring-site
- Make sure admin-control and tutoring-site use different ports

