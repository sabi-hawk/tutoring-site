import { getItemBySlug, getSections } from "@/lib/api";
import SectionRenderer from "@/components/sections/SectionRenderer";
import ItemTemplate, { ItemTemplateData } from "@/components/ItemTemplate";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function ItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const itemResponse = await getItemBySlug(slug);

  if (!itemResponse.success || !itemResponse.data) {
    notFound();
  }

  const item = itemResponse.data;

  // Get sections for this item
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
      // If parsing fails, fall through to default view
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const itemResponse = await getItemBySlug(slug);

  if (!itemResponse.success || !itemResponse.data) {
    return {
      title: "Item Not Found",
    };
  }

  const item = itemResponse.data;

  return {
    title: item.seoTitle || item.title,
    description: item.seoDescription || item.description,
    keywords: item.seoKeywords,
    openGraph: {
      title: item.ogTitle || item.title,
      description: item.ogDescription || item.seoDescription,
      images: item.ogImage ? [item.ogImage] : [],
    },
  };
}

