"use client";

interface BlogCarouselControlsProps {
  totalItems: number;
  itemsToShow: number;
  mobileItemsToShow: number;
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
  getCurrentSlideIndex: () => number;
}

export default function BlogCarouselControls({
  totalItems,
  itemsToShow,
  mobileItemsToShow,
  currentIndex,
  onPrev,
  onNext,
  onDotClick,
  getCurrentSlideIndex,
}: BlogCarouselControlsProps) {
  const totalSlides = Math.ceil(totalItems / mobileItemsToShow);
  const showArrows = totalItems > itemsToShow;
  const showDots = totalItems > mobileItemsToShow;

  return (
    <>
      {/* Left Arrow - Hidden on mobile */}
      {showArrows && (
        <button
          onClick={onPrev}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full items-center justify-center shadow-lg hover:scale-110 transition-all backdrop-blur-sm border"
          style={{
            backgroundColor: "var(--color-white)",
            borderColor: "var(--color-border-primary)",
            color: "var(--color-text-primary)",
          }}
          aria-label="Previous"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {/* Right Arrow - Hidden on mobile */}
      {showArrows && (
        <button
          onClick={onNext}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full items-center justify-center shadow-lg hover:scale-110 transition-all backdrop-blur-sm border"
          style={{
            backgroundColor: "var(--color-white)",
            borderColor: "var(--color-border-primary)",
            color: "var(--color-text-primary)",
          }}
          aria-label="Next"
        >
          <svg
            className="w-5 h-5"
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
        </button>
      )}

      {/* Dot Indicators - Only visible on mobile */}
      {showDots && (
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => onDotClick(index * mobileItemsToShow)}
              className="h-2 rounded-full transition-all"
              style={{
                width: getCurrentSlideIndex() === index ? "2rem" : "0.5rem",
                backgroundColor:
                  getCurrentSlideIndex() === index
                    ? "var(--color-primary)"
                    : "var(--color-border-primary-medium)",
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </>
  );
}

