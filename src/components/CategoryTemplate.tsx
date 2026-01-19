"use client";

import IndustryTemplate from "./IndustryTemplate";
import { IndustryTemplateData } from "@/lib/template-types";

interface CategoryTemplateProps {
  data: IndustryTemplateData;
  categoryTitle: string;
}

export default function CategoryTemplate({ data, categoryTitle }: CategoryTemplateProps) {
  return <IndustryTemplate data={data} industryTitle={categoryTitle} />;
}

export type { IndustryTemplateData as CategoryTemplateData };

