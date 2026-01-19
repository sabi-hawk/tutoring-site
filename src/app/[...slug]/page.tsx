import { getPageBySlugArray, getSections, getSettings, getItemBySlug, getCategoryBySlug } from "@/lib/api";
import SectionRenderer from "@/components/sections/SectionRenderer";
import ContactPage from "@/components/ContactPage";
import ItemTemplate, { ItemTemplateData } from "@/components/ItemTemplate";
import CategoryTemplate, { CategoryTemplateData } from "@/components/CategoryTemplate";
import { labelToSlug } from "@/lib/slug-utils";
import { notFound } from "next/navigation";

export const revalidate = 0;

// Check if a page is a contact page based on slug
function isContactPage(slugArray: string[]): boolean {
  if (slugArray.length === 0) return false;
  const slug = slugArray[slugArray.length - 1].toLowerCase();
  const contactPatterns = ["contact", "contact-us", "contactus", "get-in-touch"];
  return contactPatterns.some((pattern) => slug === pattern || slug.includes(pattern));
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugArray = slug || [];

  // Fetch settings to get dynamic labels
  const settingsResponse = await getSettings();
  const settings = settingsResponse.success && settingsResponse.data
    ? settingsResponse.data
    : { itemsLabel: "Items", categoriesLabel: "Categories" };

  const itemsLabelSlug = labelToSlug(settings.itemsLabel);
  const categoriesLabelSlug = labelToSlug(settings.categoriesLabel);

  // Check if first segment matches items or categories label
  if (slugArray.length > 0) {
    const firstSegment = slugArray[0].toLowerCase();

    // Handle item route (e.g., /services/xyz)
    if (firstSegment === itemsLabelSlug && slugArray.length > 1) {
      const itemSlug = slugArray[1];
      const itemResponse = await getItemBySlug(itemSlug);

      if (itemResponse.success && itemResponse.data) {
        const item = itemResponse.data;
        const sectionsResponse = await getSections({ itemId: item._id });
        const sections = sectionsResponse.success ? sectionsResponse.data || [] : [];

        // If sections exist, render them
        if (sections && sections.length > 0) {
          return (
            <div className="min-h-screen">
              {sections.map((section) => (
                <SectionRenderer key={section._id} section={section} />
              ))}
            </div>
          );
        }

        // If no sections, try to use template from content field
        if (item.content) {
          try {
            const templateData = JSON.parse(item.content) as ItemTemplateData;
            if (templateData && templateData.hero) {
              return (
                <div className="min-h-screen">
                  <ItemTemplate data={templateData} itemTitle={item.title} />
                </div>
              );
            }
          } catch (error) {
            console.error("Failed to parse item content:", error);
          }
        }

        // Fallback: show basic item info
        return (
          <div className="min-h-screen">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <article>
                <h1 className="text-4xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
                  {item.title}
                </h1>
                {item.description && (
                  <div className="prose prose-lg max-w-none mb-6" style={{ color: "var(--color-text-primary)" }}>
                    <p>{item.description}</p>
                  </div>
                )}
                <p className="mt-4" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
                  No sections yet. Content will appear here once sections are added from the admin panel.
                </p>
              </article>
            </main>
          </div>
        );
      }
    }

    // Handle category route (e.g., /industries/xyz)
    if (firstSegment === categoriesLabelSlug && slugArray.length > 1) {
      const categorySlug = slugArray[1];
      const categoryResponse = await getCategoryBySlug(categorySlug);

      if (categoryResponse.success && categoryResponse.data) {
        const category = categoryResponse.data;
        const sectionsResponse = await getSections({ categoryId: category._id });
        const sections = sectionsResponse.success ? sectionsResponse.data || [] : [];

        // If sections exist, render them
        if (sections && sections.length > 0) {
          return (
            <div className="min-h-screen">
              {sections.map((section) => (
                <SectionRenderer key={section._id} section={section} />
              ))}
            </div>
          );
        }

        // If no sections, try to use template from content field
        if (category.content) {
          try {
            const templateData = JSON.parse(category.content) as CategoryTemplateData;
            if (templateData && templateData.hero) {
              return (
                <div className="min-h-screen">
                  <CategoryTemplate data={templateData} categoryTitle={category.title} />
                </div>
              );
            }
          } catch (error) {
            console.error("Failed to parse category content:", error);
          }
        }

        // Fallback: show basic category info
        return (
          <div className="min-h-screen">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <article>
                <h1 className="text-4xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
                  {category.title}
                </h1>
                {category.description && (
                  <div className="prose prose-lg max-w-none mb-6" style={{ color: "var(--color-text-primary)" }}>
                    <p>{category.description}</p>
                  </div>
                )}
                <p className="mt-4" style={{ color: "var(--color-text-primary)", opacity: 0.7 }}>
                  No sections yet. Content will appear here once sections are added from the admin panel.
                </p>
              </article>
            </main>
          </div>
        );
      }
    }
  }

  // Handle regular page route
  const pageResponse = await getPageBySlugArray(slugArray);

  if (!pageResponse.success || !pageResponse.data) {
    notFound();
  }

  const page = pageResponse.data;

  // Check if this is a contact page
  const isContact = isContactPage(slugArray);

  // For contact pages, always render ContactPage component
  if (isContact) {
    return <ContactPage title={page.title} />;
  }

  // Get sections for this page
  const sectionsResponse = await getSections({ pageId: page._id });
  const sections = sectionsResponse.success ? sectionsResponse.data || [] : [];

  return (
    <div className="min-h-screen">
      {sections && sections.length > 0 ? (
        <div>
          {sections.map((section) => (
            <SectionRenderer key={section._id} section={section} />
          ))}
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article>
            <h1 className="text-4xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
              {page.title}
            </h1>
            <div className="prose prose-lg max-w-none" style={{ color: "var(--color-text-primary)" }}>
              <p>No sections yet. Content will appear here once sections are added from the admin panel.</p>
            </div>
          </article>
        </main>
      )}
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugArray = slug || [];
  const pageResponse = await getPageBySlugArray(slugArray);

  if (!pageResponse.success || !pageResponse.data) {
    return {
      title: "Page Not Found",
    };
  }

  const page = pageResponse.data;

  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription || "",
    keywords: page.seoKeywords,
    openGraph: {
      title: page.ogTitle || page.title,
      description: page.ogDescription || page.seoDescription,
      images: page.ogImage ? [page.ogImage] : [],
    },
  };
}

