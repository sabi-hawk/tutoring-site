// Helper functions for section rendering

// Get default background color for section type
export const getDefaultBackground = (sectionType: string): string => {
  const defaults: Record<string, string> = {
    about: "white",
    "item-list": "white",
    stats: "#FDF5FC",
    highlights: "white",
    portfolio: "white",
    tools: "white",
    logos: "#F3FBFD",
    cards: "#FDF5FC",
    cta: "#F6D9F4",
    faq: "white",
    "category-list": "white",
    features: "white",
    blog: "white",
    process: "white",
  };
  return defaults[sectionType] || "white";
};

// Helper function to convert hex to rgba
export const hexToRgba = (hex: string, opacity: number = 1): string => {
  if (!hex || !hex.startsWith("#")) {
    return hex;
  }
  // Handle 3-digit hex codes
  let r: number, g: number, b: number;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else {
    r = parseInt(hex.slice(1, 3), 16);
    g = parseInt(hex.slice(3, 5), 16);
    b = parseInt(hex.slice(5, 7), 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

// Check if backgroundColor is a Tailwind gradient class or theme class
export const isGradientClass = (bgColor?: string): boolean => {
  if (!bgColor) return false;
  return bgColor.startsWith("bg-gradient") || bgColor.startsWith("theme-bg-");
};

// Get background style and className for sections
export const getBackgroundStyle = (
  bgColor?: string,
  bgOpacity?: number
): { className?: string; style?: React.CSSProperties } => {
  if (!bgColor) {
    return {};
  }

  // Handle special theme classes
  if (bgColor === "white") {
    return { style: { backgroundColor: "white" } };
  }

  if (bgColor === "theme-bg-white-green-gradient" || bgColor === "theme-bg-white-blue-gradient" || bgColor === "theme-bg-light-blue-gradient" || bgColor === "theme-bg-light-green-gradient") {
    return { style: { backgroundColor: "white" } };
  }
  
  // Handle theme color values - support new card colors
  const cardColors = ["#FDF5FC", "#F3FBFD", "#FFF8F3", "#F5FCFA", "#FEF6FA", "#F3F3F7", "#F6D9F4"];
  if (cardColors.includes(bgColor) || bgColor === "white") {
    return { style: { backgroundColor: bgColor } };
  }

  // If it's a gradient class or theme class, return className
  if (isGradientClass(bgColor)) {
    return { className: bgColor };
  }

  // Otherwise, return inline style with hex color
  return {
    style: {
      backgroundColor: hexToRgba(bgColor, bgOpacity ?? 1),
    },
  };
};

