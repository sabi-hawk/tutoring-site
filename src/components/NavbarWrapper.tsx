import { getItems, getCategories, getPages, getSettings } from "@/lib/api";
import Navbar from "./Navbar";

// Force dynamic rendering to always fetch fresh navigation data from API
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function NavbarWrapper() {
  // Fetch all published pages, items, categories, and settings from API
  const [pagesResponse, itemsResponse, categoriesResponse, settingsResponse] = await Promise.all([
    getPages(),
    getItems(),
    getCategories(),
    getSettings(),
  ]);

  // Get pages
  const pages = pagesResponse.success && pagesResponse.data
    ? pagesResponse.data
        .filter((page) => page.isPublished)
        .map((page) => ({
          _id: page._id,
          title: page.title,
          slug: page.slug,
          order: page.order,
        }))
    : [];

  // Transform items for Navbar
  const serializedItems = itemsResponse.success && itemsResponse.data
    ? itemsResponse.data.map((item) => ({
        _id: item._id,
        title: item.title,
        slug: item.slug,
        order: item.order,
        navOrder: item.navOrder ?? null,
        description: item.description || "",
        icon: item.icon || "",
      }))
    : [];

  // Transform categories for Navbar
  const serializedCategories = categoriesResponse.success && categoriesResponse.data
    ? categoriesResponse.data.map((category) => ({
        _id: category._id,
        title: category.title,
        slug: category.slug,
        order: category.order,
        navOrder: category.navOrder ?? null,
        description: category.description || "",
        icon: category.icon || "",
      }))
    : [];

  // Get custom labels from settings
  const settings = settingsResponse.success && settingsResponse.data
    ? settingsResponse.data
    : { itemsLabel: "Items", categoriesLabel: "Categories" };

  return (
    <Navbar
      pages={pages}
      items={serializedItems}
      categories={serializedCategories}
      itemsLabel={settings.itemsLabel}
      categoriesLabel={settings.categoriesLabel}
    />
  );
}
