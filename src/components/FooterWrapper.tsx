import { getItems, getCategories, getSettings } from "@/lib/api";
import Footer from "./Footer";
import { labelToSlug } from "@/lib/slug-utils";

// Force dynamic rendering to always fetch fresh data from API
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function FooterWrapper() {
  // Fetch all published items, categories, and settings from API
  const [itemsResponse, categoriesResponse, settingsResponse] = await Promise.all([
    getItems(),
    getCategories(),
    getSettings(),
  ]);

  // Get custom labels from settings
  const settings = settingsResponse.success && settingsResponse.data
    ? settingsResponse.data
    : { itemsLabel: "Items", categoriesLabel: "Categories" };

  // Transform items for Footer
  const serializedItems = itemsResponse.success && itemsResponse.data
    ? itemsResponse.data.map((item) => ({
        title: item.title,
        href: `/${labelToSlug(settings.itemsLabel)}/${item.slug}`,
      }))
    : [];

  // Transform categories for Footer
  const serializedCategories = categoriesResponse.success && categoriesResponse.data
    ? categoriesResponse.data.map((category) => ({
        title: category.title,
        href: `/${labelToSlug(settings.categoriesLabel)}/${category.slug}`,
      }))
    : [];

  return (
    <Footer
      items={serializedItems}
      categories={serializedCategories}
      itemsLabel={settings.itemsLabel}
      categoriesLabel={settings.categoriesLabel}
    />
  );
}
