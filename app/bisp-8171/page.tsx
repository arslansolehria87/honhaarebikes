import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/ArticleTemplate";
import { BISP_8171_GUIDE } from "@/data/extra-guides";

export const metadata: Metadata = {
  title: BISP_8171_GUIDE.metaTitle,
  description: BISP_8171_GUIDE.metaDescription,
  alternates: { canonical: "/bisp-8171/" },
};

export default function Bisp8171Page() {
  return <ArticleTemplate guide={BISP_8171_GUIDE} />;
}
