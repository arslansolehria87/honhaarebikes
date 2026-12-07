import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/ArticleTemplate";
import { PM_LAPTOP_GUIDE } from "@/data/extra-guides";

export const metadata: Metadata = {
  title: PM_LAPTOP_GUIDE.metaTitle,
  description: PM_LAPTOP_GUIDE.metaDescription,
  alternates: { canonical: "/pm-laptop-scheme/" },
};

export default function PmLaptopPage() {
  return <ArticleTemplate guide={PM_LAPTOP_GUIDE} />;
}
