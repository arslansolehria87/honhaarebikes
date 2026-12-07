import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/ArticleTemplate";
import { APNI_CHHAT_GUIDE } from "@/data/extra-guides";

export const metadata: Metadata = {
  title: APNI_CHHAT_GUIDE.metaTitle,
  description: APNI_CHHAT_GUIDE.metaDescription,
  alternates: { canonical: "/apni-chhat-apna-ghar/" },
};

export default function ApniChhatPage() {
  return <ArticleTemplate guide={APNI_CHHAT_GUIDE} />;
}
