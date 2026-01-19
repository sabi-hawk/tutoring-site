"use client";

import Link from "next/link";
import Image from "next/image";

interface BlogPost {
  title?: string;
  excerpt?: string;
  image?: string;
  category?: string;
  author?: string;
  date?: string;
  link?: string;
}

interface BlogCardProps {
  post: BlogPost;
  variant?: "mobile" | "desktop";
}

// Helper to check if image is a URL
const isImageUrl = (image?: string): boolean => {
  if (!image) return false;
  return image.startsWith("http") || image.startsWith("/");
};

export default function BlogCard({ post, variant = "desktop" }: BlogCardProps) {
  const isMobile = variant === "mobile";

  return (
    <article className={isMobile ? "group flex-shrink-0 w-full px-2" : "group"}>
      <Link href={post.link || "#"} className="block h-full">
        <div
          className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ${
            isMobile
              ? "hover:shadow-xl"
              : "hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col"
          }`}
          style={{ backgroundColor: "var(--color-white)" }}
        >
          {/* Post Image */}
          <div className="relative h-56 overflow-hidden">
            {isImageUrl(post.image) ? (
              <img
                src={post.image}
                alt={post.title || "Blog post"}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: "var(--color-primary-light)" }}
              >
                <div className="text-6xl opacity-50">{post.image || "📝"}</div>
              </div>
            )}
            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity ${
                isMobile ? "from-black/20" : ""
              }`}
            ></div>
            {/* Category Badge */}
            {post.category && (
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    isMobile ? "shadow-md" : "shadow-lg"
                  }`}
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "var(--color-white)",
                  }}
                >
                  {post.category}
                </span>
              </div>
            )}
          </div>

          {/* Post Content */}
          <div className={`p-6 ${!isMobile ? "flex-1 flex flex-col" : ""}`}>
            {post.title && (
              <h3
                className="text-xl font-bold mb-3 line-clamp-2 group-hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-text-primary)" }}
              >
                {post.title}
              </h3>
            )}
            {post.excerpt && (
              <p
                className={`text-sm mb-4 line-clamp-3 leading-relaxed ${
                  !isMobile ? "flex-1" : ""
                }`}
                style={{ color: "var(--color-text-primary)", opacity: 0.7 }}
              >
                {post.excerpt}
              </p>
            )}
            <div
              className={`flex items-center justify-between pt-4 border-t ${
                !isMobile ? "mt-auto" : ""
              }`}
              style={{ borderColor: "var(--color-border-dark)" }}
            >
              <div
                className="flex items-center gap-4 text-xs"
                style={{ color: "var(--color-text-primary)", opacity: 0.6 }}
              >
                {post.author && (
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    {post.author}
                  </span>
                )}
                {post.date && (
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {post.date}
                  </span>
                )}
              </div>
              <span
                className="text-xs font-semibold flex items-center gap-1"
                style={{ color: "var(--color-primary)" }}
              >
                Read More
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

