# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   cd tutoring-site
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```
   
   Replace `http://localhost:3000` with your admin-control server URL.

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:3001` (or the next available port).

## What's Included

✅ Next.js 16 with App Router  
✅ TypeScript configuration  
✅ Tailwind CSS 4 setup  
✅ API client utilities (`src/lib/api.ts`)  
✅ Basic home page structure  
✅ Theme styles matching admin-control  

## Next Steps

1. **Copy Section Components**
   Copy all section components from `admin-control/src/components/sections/` to `tutoring-site/src/components/sections/`

2. **Copy Navbar & Footer**
   Copy `Navbar.tsx`, `NavbarWrapper.tsx`, `Footer.tsx`, and `FooterWrapper.tsx` from admin-control

3. **Copy Template Components**
   Copy `ItemTemplate.tsx`, `CategoryTemplate.tsx`, and related template files

4. **Set Up Dynamic Routes**
   - Create `src/app/[...slug]/page.tsx` for dynamic pages
   - Create `src/app/items/[slug]/page.tsx` for item pages
   - Create `src/app/categories/[slug]/page.tsx` for category pages

5. **Update SectionRenderer**
   Import and use the actual section components instead of the placeholder

## Testing the Connection

Once you have the admin-control server running, you can test the API connection:

```bash
# Test if API is accessible
curl http://localhost:3000/api/items
```

If you get a JSON response, the API is working correctly.

## Troubleshooting

**Issue: Cannot connect to API**
- Make sure admin-control server is running
- Check that `NEXT_PUBLIC_API_URL` in `.env` matches your admin-control server URL
- Verify CORS is enabled on admin-control (should be automatic)

**Issue: No content showing**
- Make sure you have published pages/items/categories in admin-control
- Check browser console for API errors
- Verify the API endpoints are returning data

**Issue: Styling not working**
- Make sure Tailwind CSS is properly configured
- Check that `globals.css` is imported in `layout.tsx`
- Verify PostCSS config is correct

