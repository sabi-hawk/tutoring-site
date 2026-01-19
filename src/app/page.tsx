import { getPageBySlug, getSections } from "@/lib/api";
import SectionRenderer from "@/components/sections/SectionRenderer";

export const revalidate = 0;

export default async function Home() {
  // Get home page
  const pageResponse = await getPageBySlug("home");
  
  if (!pageResponse.success || !pageResponse.data) {
    return (
      <div className="min-h-screen bg-[#f7f2ed] flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-[rgb(35,35,35)] mb-4">
            Welcome
          </h1>
          <p className="text-xl text-[rgb(35,35,35)] mb-8">
            Homepage content is being loaded...
          </p>
        </div>
      </div>
    );
  }

  const page = pageResponse.data;

  // Get sections for the homepage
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
            <h1 className="text-4xl font-bold text-[rgb(35,35,35)] mb-6">
              {page.title}
            </h1>
            <div className="prose prose-lg max-w-none text-[rgb(35,35,35)]">
              <p>No sections yet. Content will appear here once sections are added from the admin panel.</p>
            </div>
          </article>
        </main>
      )}
    </div>
  );
}

export async function generateMetadata() {
  const pageResponse = await getPageBySlug("home");
  
  if (!pageResponse.success || !pageResponse.data) {
    return {
      title: "Tutoring Site",
      description: "Your tutoring website",
    };
  }

  const page = pageResponse.data;

  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription || "Your tutoring website",
    keywords: page.seoKeywords,
    openGraph: {
      title: page.ogTitle || page.title,
      description: page.ogDescription || page.seoDescription,
      images: page.ogImage ? [page.ogImage] : [],
    },
  };
}

