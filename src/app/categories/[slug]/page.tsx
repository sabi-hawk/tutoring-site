import { getCategoryBySlug, getSections } from "@/lib/api";
import SectionRenderer from "@/components/sections/SectionRenderer";
import CategoryTemplate, { CategoryTemplateData } from "@/components/CategoryTemplate";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryResponse = await getCategoryBySlug(slug);

  if (!categoryResponse.success || !categoryResponse.data) {
    notFound();
  }

  const category = categoryResponse.data;

  // Get sections for this category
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
      // If parsing fails, fall through to default view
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryResponse = await getCategoryBySlug(slug);

  if (!categoryResponse.success || !categoryResponse.data) {
    return {
      title: "Category Not Found",
    };
  }

  const category = categoryResponse.data;

  return {
    title: category.seoTitle || category.title,
    description: category.seoDescription || category.description,
    keywords: category.seoKeywords,
    openGraph: {
      title: category.ogTitle || category.title,
      description: category.ogDescription || category.seoDescription,
      images: category.ogImage ? [category.ogImage] : [],
    },
  };
}

